// P0.5 snapshot. Keep legacy release frozen.
export function money(input:string) {
  const v=input.trim()
  if(!/^(?:0|[1-9]\d{0,6})(?:\.\d{1,2})?$/.test(v)) return 0
  const [whole,part='']=v.split('.')
  return Number(whole)*100+Number(part.padEnd(2,'0'))
}

export function inspectPayment(raw:string) {
  const fail=(reason:string)=>({cents:0,reason})
  let text=raw.normalize('NFKC').replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g,'')
    .replace(/[\r\u2028\u2029]/g,'\n').replace(/[ \t]+/g,' ').trim()
  if(!text) return fail('E1 未收到截图文字，请检查文本变量')
  if(/退款|失败|待支付|待付款|取消|未支付|收款(?!方)|收入|转账|红包|余额不足/.test(text)) return fail('E2 检测到非支出或异常状态')
  const paid=Array.from(text.matchAll(/(?:^|\n)\s*(?:实付(?:金额)?|实际支付|实际付款)[\s:]*[¥￥]?\s*(\d+(?:\.\d{1,2})?)\s*元?[ \t]*(?=\n|$)/g))
  if(paid.length===1&&money(paid[0][1]))return {cents:money(paid[0][1]),reason:''}
  const values=new Set<number>()
  // 只在成功提示后容忍少量 OCR 噪声。禁止跨过其他数字、汉字、正负号或百分号。
  text=text.replace(/(支\s*付|付\s*款)\s*成\s*功/g,s=>s.replace(/\s/g,''))
    .replace(/(\d) *\. *(\d{2})(?!\d)/g,'$1.$2')
  const nearby=/(?:支付|付款)成功[ :]*\n*(?:[^\dA-Za-z\u3400-\u9fff+%.,\n\-−]{0,8}\n?)[ ]*(\d{1,7}) *\. *(\d{2}) *(?:元)? *(?=$|\n)/g
  for(const m of text.matchAll(nearby)){
    const n=money(m[1]+'.'+m[2])
    if(!n) return fail('E3 金额格式无效')
    values.add(n)
  }
  for(const m of text.matchAll(/(?:实付(?:金额)?|实际支付|支付金额|付款金额|支付成功|付款成功|[¥￥])[\s:：]*[¥￥]?\s*(\d+(?:\.\d+)?)(?![\d.,，:：年月日%])/g)){
    const n=money(m[1])
    if(!n) return fail('E3 金额格式无效')
    values.add(n)
  }
  if(values.size>1) return fail('E4 检测到多个金额，请核对')
  if(values.size===1) return {cents:Array.from(values)[0],reason:''}
  const label=/(?:支付|付款)成功/.test(text)
  const decimal=/\d+ *\. *\d{2}(?!\d)/.test(text)
  return fail('E5 收到 '+raw.length+' 字 · 成功标记'+(label?'有':'无')+' · 两位小数'+(decimal?'有':'无'))
}
