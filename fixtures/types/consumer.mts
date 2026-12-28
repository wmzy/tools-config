// 消费方视角：NodeNext 下按包名默认导入四个入口，默认导出必须是配置对象本体。
// 回归背景：包没有 "type": "module"，`.d.ts` 会被 NodeNext 当作 CJS 声明，
// 默认导入拿到的是模块命名空间，属性访问全部报错——声明文件必须是 `.d.mts`。
import eslintConfig from 'tools-config/eslint';
import typeCheckedConfig from 'tools-config/eslint/type-checked';
import stylelintConfig from 'tools-config/stylelint';
import prettierConfig from 'tools-config/prettier';

const flatConfigCount: number = eslintConfig.length;
const typeCheckedConfigCount: number = typeCheckedConfig.length;
const stylelintRules: unknown = stylelintConfig.rules;
const prettierSingleQuote: boolean | undefined = prettierConfig.singleQuote;

export { flatConfigCount, typeCheckedConfigCount, stylelintRules, prettierSingleQuote };
