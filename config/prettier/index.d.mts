import type { Options } from 'prettier';

// 与 index.mjs 再导出的 JSON 同构。直接引用 prettier 类型：prettier 是可选 peer，
// 用到本入口的消费方必然装有它，不会为本包引入额外类型依赖。
// 用 .d.mts 而非 .d.ts：本包无 "type": "module"，nodenext 消费方会把 .d.ts 当 CJS
// 声明，`import config from 'tools-config/prettier'` 得到的是模块命名空间而非默认导出。
declare const config: Options;

export default config;
