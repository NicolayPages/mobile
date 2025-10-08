module.exports = {
  root: true,
  extends: ['@react-native', 'plugin:import/typescript'],
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },
  settings: {
    'import/resolver': {
      typescript: {
        project: './tsconfig.json',
      },
    },
  },
  plugins: ['simple-import-sort', 'import'],
  rules: {
    'import/order': 'off',

    'simple-import-sort/imports': [
      'error',
      {
        groups: [
          ['^\\u0000'],
          ['^react', '^react-native'],
          ['^@?\\w'],
          ['^components/'],
          ['^constants/'],
          ['^hooks/'],
          ['^layouts/'],
          ['^stacks/'],
          ['^types/'],
          ['^ui/'],
          ['^utils/'],
          ['^\\.'],
        ],
      },
    ],
    'simple-import-sort/exports': 'error',
    'import/newline-after-import': ['error', { count: 1 }],
  },
};
