module.exports = {
  root: true,
  extends: ['@react-native', '@feature-sliced'],
  parser: '@typescript-eslint/parser',
  settings: {
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true,
      },
    },
  },
  rules: {
    // 'sort-imports': 'off',
    'import/order': 'off',
    // '@typescript-eslint/member-ordering': 'off',
  },
};
