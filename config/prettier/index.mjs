// 消费方 ESM 入口。裸 JSON 导出要求导入方写导入属性（`with { type: 'json' }`），
// 而 prettier 加载 prettier.config.mjs 时遇到属性缺失会以 Invalid configuration
// 退出——文档里的 `export { default } from 'tools-config/prettier'` 写法在 Node 上
// 从未真正可用。属性在包内写一次，对外是普通 ESM 默认导出；配置本体仍只有
// ../prettier.json 一份（.prettierrc 字符串形式与 CJS require 继续走它）。
export { default } from '../prettier.json' with { type: 'json' };
