// BuCost P0 · Scriptable · 仅供模拟测试
"use strict";
function money(input) {
    const v = input.trim();
    if (!/^(?:0|[1-9]\d{0,6})(?:\.\d{1,2})?$/.test(v))
        return 0;
    const [whole, part = ''] = v.split('.');
    return Number(whole) * 100 + Number(part.padEnd(2, '0'));
}
function candidate(text) {
    if (/退款|失败|待支付|待付款|取消|未支付|收款|收入|转账|红包|余额不足/.test(text))
        return 0;
    const values = new Set();
    // 截图 OCR 可能把 ¥ 识别成 ₴ 加圆点。仅修正成功提示紧邻的独立金额行。
    text = text.replace(/((?:支付|付款)成功[ \t:：]*\r?\n[ \t]*)[₴¥￥]?[ \t]*[·•∙⋅・][ \t]*(?=\d{1,7}\.\d{2}[ \t]*元?[ \t]*\r?$)/gm, '$1¥');
    for (const m of text.matchAll(/(?:实付(?:金额)?|实际支付|支付金额|付款金额|支付成功|付款成功|[¥￥])[\s:：]*[¥￥]?\s*(\d+(?:\.\d+)?)(?![\d.,，:：年月日%])/g)) {
        const n = money(m[1]);
        if (!n)
            return 0;
        values.add(n);
    }
    return values.size === 1 ? Array.from(values)[0] : 0;
}
const fm = FileManager.local();
const dir = fm.joinPath(fm.documentsDirectory(), 'BuCost-P0-v1');
const amount = (n) => (n / 100).toFixed(2);
const short = (e) => e.id.slice(0, 8);
function valid(e) {
    return e && /^[\da-f-]{36}$/i.test(e.id) && Number.isSafeInteger(e.at) && e.at > 0 &&
        Number.isSafeInteger(e.cents) && e.cents > 0 && e.cents <= 999999999 &&
        (e.source === '指令' || e.source === '自测');
}
function load() {
    const rows = [];
    let bad = 0;
    for (const name of fm.listContents(dir).filter(n => n.endsWith('.json'))) {
        try {
            const row = JSON.parse(fm.readString(fm.joinPath(dir, name)));
            if (!valid(row) || row.id + '.json' !== name)
                throw Error();
            rows.push(row);
        }
        catch {
            bad++;
        }
    }
    return { rows: rows.sort((a, b) => b.at - a.at), bad };
}
function save(e) {
    if (!valid(e))
        throw Error('无效记录');
    const path = fm.joinPath(dir, e.id + '.json');
    const data = JSON.stringify(e);
    if (!fm.fileExists(path))
        fm.writeString(path, data);
    if (fm.readString(path) !== data)
        throw Error('写后校验失败');
}
async function choose(title, message, buttons) {
    const a = new Alert();
    a.title = title;
    a.message = message;
    buttons.forEach(b => a.addAction(b));
    a.addCancelAction('取消');
    return await a.presentAlert();
}
async function report(msg) {
    Script.setShortcutOutput(msg);
    if (config.runsInApp)
        await choose('布记 · P0', msg, ['好']);
}
async function record(text, self) {
    const guess = self ? 1234 : candidate(text);
    const a = new Alert();
    a.title = '仅测试 · 支出金额（元）';
    a.message = guess ? '请核对金额，确认后写入测试账本。' : '金额不明确或非支出，请取消或手填模拟金额。';
    a.addTextField('例如 12.34', guess ? amount(guess) : '');
    a.addAction('保存测试记录');
    a.addCancelAction('取消');
    if (await a.presentAlert() !== 0)
        return report('已取消，未写入');
    const cents = money(a.textFieldValue(0));
    if (!cents)
        return report('金额无效，未写入');
    const now = Date.now();
    if (load().rows.some(e => e.cents === cents && Math.abs(now - e.at) < 60000)) {
        if (await choose('可能重复', '一分钟内已有同额记录。', ['仍记一笔']) !== 0)
            return report('重复已取消，未写入');
    }
    const e = { id: UUID.string(), at: now, cents, source: self ? '自测' : '指令' };
    save(e);
    await report('已读回 ¥' + amount(cents) + ' · ' + short(e) + ' · 共 ' + load().rows.length + ' 笔');
}
async function home() {
    const { rows, bad } = load();
    const list = rows.slice(0, 20).map(e => '<div><b>' + e.source + ' · ' + short(e) + '</b><strong>¥' + amount(e.cents) + '</strong><br><small>' + new Date(e.at).toLocaleString() + '</small></div>').join('');
    const view = new WebView();
    await view.loadHTML(`<!doctype html><html lang="zh"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline'">
<style>
body{background:#fff8ec;color:#493124;font:16px -apple-system,sans-serif;margin:22px auto;padding:0 18px;max-width:500px}
header,div{padding:16px;background:#fffdf8;border:1px solid #ebddc7;border-radius:16px;margin-bottom:9px}
header{background:#ffe6aa}h1{font-size:30px;margin:10px 0}strong{float:right}small{color:#755948;line-height:1.8}p{font-weight:bold}
</style>
<header>🥐 布记 · P0 测试账本<h1>¥${amount(rows.reduce((n, e) => n + e.cents, 0))}</h1>
${rows.length} 笔模拟支出 · 本机</header>
<p>${bad ? '有 ' + bad + ' 份异常文件，未计入总额' : '最近记录 · 最多 20 笔'}</p>
${list || '<div>还没有测试记录</div>'}
<small>核对编号后关闭此页，返回测试菜单。再次打开会重新读取本机文件。</small></html>`);
    if (await view.evaluateJavaScript('document.querySelector("header").textContent.includes("布记")') !== true)
        throw Error('页面通信失败');
    await view.present(false);
}
async function menu() {
    while (true) {
        const { rows, bad } = load();
        const action = await choose('布记 · P0.2', rows.length + ' 笔 · 异常 ' + bad + ' 份 · 仅用模拟数据', ['查看本机账本', '模拟记一笔 ¥12.34', '导出测试副本', '只读核对副本']);
        if (action < 0)
            return;
        if (action === 0)
            await home();
        if (action === 1)
            await record('', true);
        if (action === 2)
            await DocumentPicker.exportString(JSON.stringify({ format: 'bucost-p0', rows }), 'BuCost-P0.json');
        if (action === 3) {
            const file = await DocumentPicker.openFile();
            if (!file)
                continue;
            const data = JSON.parse(fm.readString(file));
            const ok = data.format === 'bucost-p0' && Array.isArray(data.rows) && data.rows.every(valid) &&
                data.rows.length === rows.length && data.rows.every((e, i) => JSON.stringify(e) === JSON.stringify(rows[i]));
            await choose('只读核对', ok && !bad ? '与本机一致' : '不一致或存在异常记录，未改动本机账本', ['好']);
        }
    }
}
async function runP0() {
    let step = '本地目录';
    try {
        if (!fm.fileExists(dir))
            fm.createDirectory(dir, true);
        const arg = args.shortcutParameter;
        if (arg == null || arg === '' || arg === 'HOME') {
            step = '桌面菜单或文件操作';
            await menu();
        }
        else if (typeof arg === 'string' && arg.startsWith('P0:')) {
            step = '快捷记账';
            await record(arg.slice(3, 10003), false);
        }
        else
            await report('请传入文本 HOME 或 P0: 加模拟支付文字');
    }
    catch {
        await report(step + '中断，请重新打开核对记录后再试。请检查权限、文件格式和运行方式。');
    }
    finally {
        Script.complete();
    }
}

await runP0();
