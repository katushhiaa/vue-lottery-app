module.exports = {
    root: true,
    env: { browser: true, node: true, es2021: true },
    extends: [
        'eslint:recommended',
        'plugin:vue/vue3-recommended',
        '@vue/eslint-config-typescript',
        'plugin:prettier/recommended',
    ],
    parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
    },
    rules: {
        'no-alert': 'error',
        'no-console': 'warn',
        'vue/multi-word-component-names': 'off',
    },
};
