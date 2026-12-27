// BuCost P0 · Scriptable · 仅供模拟测试
"use strict";
function money(input) {
    const v = input.trim();
    if (!/^(?:0|[1-9]\d{0,6})(?:\.\d{1,2})?$/.test(v))
        return 0;
    const [whole, part = ''] = v.split('.');
    return Number(whole) * 100 + Number(part.padEnd(2, '0'));
}
const version = 'P0.5';
function inspectPayment(raw) {
    const fail = (reason) => ({ cents: 0, reason });
    let text = raw.normalize('NFKC').replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '')
        .replace(/[\r\u2028\u2029]/g, '\n').replace(/[ \t]+/g, ' ').trim();
    if (!text)
        return fail('E1 未收到截图文字，请检查文本变量');
    if (/退款|失败|待支付|待付款|取消|未支付|收款|收入|转账|红包|余额不足/.test(text))
        return fail('E2 检测到非支出或异常状态');
    const values = new Set();
    // 只在成功提示后容忍少量 OCR 噪声。禁止跨过其他数字、汉字、正负号或百分号。
    text = text.replace(/(支\s*付|付\s*款)\s*成\s*功/g, s => s.replace(/\s/g, ''))
        .replace(/(\d) *\. *(\d{2})(?!\d)/g, '$1.$2');
    const nearby = /(?:支付|付款)成功[ :]*\n*(?:[^\dA-Za-z\u3400-\u9fff+%.,\n\-−]{0,8}\n?)[ ]*(\d{1,7}) *\. *(\d{2}) *(?:元)? *(?=$|\n)/g;
    for (const m of text.matchAll(nearby)) {
        const n = money(m[1] + '.' + m[2]);
        if (!n)
            return fail('E3 金额格式无效');
        values.add(n);
    }
    for (const m of text.matchAll(/(?:实付(?:金额)?|实际支付|支付金额|付款金额|支付成功|付款成功|[¥￥])[\s:：]*[¥￥]?\s*(\d+(?:\.\d+)?)(?![\d.,，:：年月日%])/g)) {
        const n = money(m[1]);
        if (!n)
            return fail('E3 金额格式无效');
        values.add(n);
    }
    if (values.size > 1)
        return fail('E4 检测到多个金额，请核对');
    if (values.size === 1)
        return { cents: Array.from(values)[0], reason: '' };
    const label = /(?:支付|付款)成功/.test(text);
    const decimal = /\d+ *\. *\d{2}(?!\d)/.test(text);
    return fail('E5 收到 ' + raw.length + ' 字 · 成功标记' + (label ? '有' : '无') + ' · 两位小数' + (decimal ? '有' : '无'));
}
const fm = FileManager.local();
const dir = fm.joinPath(fm.documentsDirectory(), 'BuCost-P0-v1');
const amount = (n) => (n / 100).toFixed(2);
const short = (e) => e.id.slice(0, 8);
function valid(e) {
    return e && typeof e.id === 'string' && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(e.id) &&
        Number.isSafeInteger(e.at) && e.at > 0 && e.at <= 8640000000000000 &&
        Number.isSafeInteger(e.cents) && e.cents > 0 && e.cents <= 999999999 &&
        (e.source === '指令' || e.source === '自测');
}
function load(folder = dir) {
    const rows = [];
    let bad = 0;
    for (const name of fm.listContents(folder).filter(n => n.endsWith('.json'))) {
        try {
            const row = JSON.parse(fm.readString(fm.joinPath(folder, name)));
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
function save(e, folder = dir) {
    if (!valid(e))
        throw Error('无效记录');
    const path = fm.joinPath(folder, e.id + '.json');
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
    const { cents: guess, reason } = self ? { cents: 1234, reason: '' } : inspectPayment(text);
    const a = new Alert();
    a.title = version + ' · 测试支出（元）';
    a.message = guess ? '请核对金额，确认后写入测试账本。' : reason + '\n请取消或手填模拟金额。';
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
function same(a, b) {
    const index = new Map(a.map(row => [row.id, row]));
    return a.length === b.length && b.every(row => {
        const orig = index.get(row.id);
        return orig && orig.at === row.at && orig.source === row.source && orig.cents === row.cents;
    });
}
function decodeBackup(raw) {
    const data = JSON.parse(raw.replace(/^\uFEFF/, ''));
    if (data?.format !== 'bucost-p0' || (data.schema !== undefined && data.schema !== 1) ||
        !Array.isArray(data.rows) || data.rows.length > 10000)
        throw Error('格式不支持');
    const ids = new Set();
    return data.rows.map((row) => {
        if (!valid(row) || ids.has(row.id.toLowerCase()))
            throw Error('记录无效或重复');
        ids.add(row.id.toLowerCase());
        const { id, at, cents, source } = row;
        return { id, at, cents, source };
    });
}
function drill(entries) {
    const before = load();
    const scratch = fm.joinPath(fm.temporaryDirectory(), 'BuCost-drill-' + UUID.string());
    if (fm.fileExists(scratch))
        throw Error('临时目录已存在');
    fm.createDirectory(scratch, false);
    try {
        for (const row of entries)
            save(row, scratch);
        const restored = load(scratch);
        if (restored.bad || !same(entries, restored.rows))
            throw Error('恢复读回异常');
        const after = load();
        if (after.bad || before.bad || !same(before.rows, after.rows))
            return '核对期间本机账本变化或存在异常，请检查后重试。';
        const total = amount(restored.rows.reduce((s, r) => s + r.cents, 0));
        const status = same(after.rows, restored.rows) ? '与本机逐笔一致' : '与本机不同，请检查是否选择了旧副本';
        return '临时恢复成功 · ' + restored.rows.length + ' 笔 · ¥' + total + '\n' + status + '\n原账本未变';
    }
    finally {
        fm.remove(scratch);
    }
}
async function checkBackup(restore) {
    let message;
    try {
        const file = await DocumentPicker.openFile();
        if (!file)
            return;
        const entries = decodeBackup(fm.readString(file));
        if (restore) {
            message = entries.length ? drill(entries) : '副本为空，未进行恢复演练';
        }
        else {
            const current = load();
            message = !current.bad && same(current.rows, entries) ? '与本机一致' : '不一致或存在异常记录，未改动本机账本';
        }
    }
    catch {
        message = '文件不一致、读取取消或临时恢复失败。请选用布记 P0 导出的 JSON，原账本未覆盖。';
    }
    await choose(restore ? '恢复演练' : '只读核对', message, ['好']);
}
async function menu() {
    while (true) {
        const { rows, bad } = load();
        const action = await choose('布记 · ' + version, rows.length + ' 笔 · 异常 ' + bad + ' 份 · 仅用模拟数据', ['查看本机账本', '模拟记一笔 ¥12.34', '导出测试副本', '只读核对副本', '恢复演练（不覆盖）']);
        if (action < 0)
            return;
        if (action === 0)
            await home();
        if (action === 1)
            await record('', true);
        if (action === 2) {
            if (bad || !rows.length || rows.length > 10000) {
                await choose('未导出', '请检查账本是否为空、含异常文件或超过一万笔。', ['好']);
                continue;
            }
            await DocumentPicker.exportString(JSON.stringify({ format: 'bucost-p0', schema: 1, rows }), 'BuCost-P0-' + Date.now() + '.json');
        }
        if (action === 3 || action === 4)
            await checkBackup(action === 4);
    }
}
// Two independent shortcut invocations. No Alert or WebView in either one.
function background(input) {
    if (input.startsWith('Q:')) {
        const { cents, reason } = inspectPayment(input.slice(2, 10002));
        if (!cents)
            return '请取消 · ' + reason;
        return '确认测试支出 ¥' + amount(cents) + '？';
    }
    // Only accept the exact preview passed by the shortcut after iOS confirmation.
    const match = /^SAVE:确认测试支出 ¥(\d{1,7}\.\d{2})？$/.exec(input);
    const cents = match ? money(match[1]) : 0;
    if (!cents)
        return '确认内容无效，未写入';
    if (!fm.fileExists(dir))
        fm.createDirectory(dir, true);
    const { rows, bad } = load();
    if (bad)
        return '账本有异常文件，请前台检查，未写入';
    const now = Date.now();
    const last = rows.find(e => e.cents === cents && Math.abs(now - e.at) < 60000);
    if (last)
        return '一分钟内已有同额记录 ' + short(last) + '，未重复写入';
    const e = { id: UUID.string(), at: now, cents, source: '指令' };
    save(e);
    const check = load();
    if (!check.rows.some(r => r.id === e.id))
        throw Error('未找到记录');
    return '已读回 ¥' + amount(cents) + ' · ' + short(e) + ' · 共 ' + check.rows.length + ' 笔';
}
async function runP0() {
    let step = '本地目录';
    try {
        const arg = args.shortcutParameter;
        if (typeof arg === 'string' && (arg.startsWith('Q:') || arg.startsWith('SAVE:'))) {
            let result;
            try {
                result = background(arg);
            }
            catch {
                result = version + ' 执行中断，请在前台核对账本后再试';
            }
            Script.setShortcutOutput(result);
            return;
        }
        if (!fm.fileExists(dir))
            fm.createDirectory(dir, true);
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
