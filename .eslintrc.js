module.exports = {
  root: true,
  extends: '@react-native',
  plugins: ['import'],
  rules: {
    'react-hooks/exhaustive-deps': 'off',
    'no-console': ['warn', { allow: ['error', 'warn'] }],
    '@typescript-eslint/no-explicit-any': 'off',

    // Сортировка и группировка импортов по FSD
    'import/order': [
      'warn',
      {
        groups: [
          'builtin', // встроенные модули Node.js
          'external', // npm-пакеты (react, react-native, zustand ...)
          'internal', // внутренние алиасы (@entities, @features, ...)
          ['parent', 'sibling', 'index'], // относительные импорты
        ],
        pathGroups: [
          // React и React Native всегда первыми среди external
          { pattern: 'react', group: 'external', position: 'before' },
          { pattern: 'react-native', group: 'external', position: 'before' },
          // FSD-слои в порядке строгой иерархии (нижние → верхние)
          { pattern: '@entities/**', group: 'internal', position: 'before' },
          { pattern: '@features/**', group: 'internal', position: 'before' },
          { pattern: '@widgets/**', group: 'internal', position: 'before' },
          { pattern: '@pages/**', group: 'internal', position: 'before' },
          { pattern: '@app/**', group: 'internal', position: 'before' },
          { pattern: '@shared/**', group: 'internal', position: 'after' }, // shared — самый нижний слой
        ],
        pathGroupsExcludedImportTypes: ['react'],
        // Разделять группы пустыми строками
        'newlines-between': 'always',
        // Сортировать внутри групп по алфавиту
        alphabetize: { order: 'asc', caseInsensitive: true },
      },
    ],
    // Запретить import * как namespace (необязательно)
    'import/no-namespace': 'off',
  },
  settings: {
    'import/resolver': {
      typescript: {}, // использует tsconfig.json для разрешения алиасов
    },
  },
};
