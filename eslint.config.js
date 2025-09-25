// @ts-check
const eslint = require("@eslint/js");
const tseslint = require("typescript-eslint");
const angular = require("angular-eslint");
const eslintPluginPrettierRecommended = require("eslint-plugin-prettier/recommended");
const eslintPluginTsdoc = require("eslint-plugin-tsdoc");
const eslintPluginSql = require("eslint-plugin-sql");

module.exports = tseslint.config(
  {
    files: ["**/*.ts"],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
      ...angular.configs.tsRecommended,
      eslintPluginPrettierRecommended,
      {
        files: ["**/*.{ts,tsx}"],
        plugins: {
          tsdoc: eslintPluginTsdoc,
        },
        rules: {
          "tsdoc/syntax": "warn",
        },
      },
    ],
    processor: angular.processInlineTemplates,
    rules: {
      "@angular-eslint/directive-selector": [
        "error",
        {
          type: "attribute",
          prefix: "app",
          style: "camelCase",
        },
      ],
      "@angular-eslint/component-selector": [
        "error",
        {
          type: "element",
          prefix: "app",
          style: "kebab-case",
        },
      ],
    },
  },
  {
    files: ["**/*.html"],
    extends: [
      ...angular.configs.templateRecommended,
      ...angular.configs.templateAccessibility,
      eslintPluginPrettierRecommended,
    ],
    rules: {},
  },
  {
    files: ["**/*.sql"],
    plugins: {
      sql: eslintPluginSql.default,
    },
    rules: {
      "sql/format": [
        2,
        {
          ignoreExpressions: false,
          ignoreInline: true,
          ignoreTagless: true,
        },
      ],
      "sql/no-unsafe-query": [
        2,
        {
          allowLiteral: false,
        },
      ],
    },
    settings: {
      sql: {
        placeholderRule: "\\?",
      },
    },
  },
);
