module.exports = {
  extends: ['expo', 'prettier'],
  plugins: ['react-hooks'],
  rules: {
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    // ninguna feature importa a otra
    'no-restricted-imports': ['error', { patterns: ['@/features/*/*'] }],
  },
};
