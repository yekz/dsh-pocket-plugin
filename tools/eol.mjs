// Windows 上 core.autocrlf=true 会把入库的 LF 生成物检出为 CRLF。
// 生成物内容仍以 LF 为真源；守卫只归一化行尾，内容差异照旧拦截。
export function normalizeEol(value) {
  return (typeof value === 'string' ? value : value.toString('utf8')).replace(/\r\n/g, '\n');
}
