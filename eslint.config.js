const { defineConfig } = require("eslint/config");

module.exports = defineConfig([
  {
    files: ["src/**/*.js", "scripts/**/*.js", "webpack.config.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        CANVAS_RENDERER: "readonly",
        __dirname: "readonly",
        document: "readonly",
        module: "readonly",
        require: "readonly",
        WEBGL_RENDERER: "readonly",
        window: "readonly",
      },
    },
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-undef": "error",
    },
  },
]);
