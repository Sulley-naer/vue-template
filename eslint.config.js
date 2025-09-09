// eslint.config.js
import antfu from '@antfu/eslint-config'

export default antfu({
  // Type of the project. 'lib' for libraries, the default is 'app'
  type: 'lib',

  // Enable stylistic formatting rules
  // stylistic: true,

  // Or customize the stylistic rules
  stylistic: {
    indent: 2, // 4, or 'tab'
    quotes: 'single', // or 'double'
  },

  // TypeScript and Vue are autodetected, you can also explicitly enable them:
  typescript: true,
  vue: true,

  // Disable jsonc and yaml support
  jsonc: false,
  yaml: false,

  // `.eslintignore` is no longer supported in Flat config, use `ignores` instead
  ignores: [
    '**/fixtures',
    '@typescript-eslint/ban-ts-comment',
    // 忽略 Markdown 文件，因为它们不是 JavaScript/TypeScript 代码
    '**/*.md',
    // ...globs
  ],

  // Custom rules
  rules: {
    // 关闭 console 警告
    'no-console': 'off',
    // 关闭 TypeScript 函数返回类型检查
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    // 将未使用变量从错误改为警告
    '@typescript-eslint/no-unused-vars': 'warn',
    'vue/no-restricted-v-bind': 'off',
    'n/prefer-global/process': 'off',
    // 关闭未使用捕获组检查
    'regexp/no-unused-capturing-group': 'off',
    // 将 unused-imports 的未使用变量也改为警告
    'unused-imports/no-unused-vars': 'warn',
    'vue/custom-event-name-casing': 'warn',
    'vue/prop-name-casing': 'warn',
    // 关闭 Vue HTML 缩进检查
    'vue/html-indent': 'off',
    // 关闭其他缩进和格式检查
    'style/indent': 'off',
    'style/key-spacing': 'off',
    'vue/first-attribute-linebreak': 'off',
    'vue/html-closing-bracket-newline': 'off',
    // 关闭其他格式和风格检查
    'prefer-template': 'off',
    'style/space-infix-ops': 'off',
    'ts/ban-ts-comment': 'off',
    // 关闭尾随逗号检查
    'style/comma-dangle': 'off',
  },
})
