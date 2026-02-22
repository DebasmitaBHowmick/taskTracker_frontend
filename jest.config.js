export default {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  moduleNameMapper: {
    '\\.(css|less|scss)$': 'identity-obj-proxy',
  },
  testMatch: ['**/tests/**/*.test.(js|jsx)', '**/*.test.(js|jsx)'],
  setupFilesAfterFramework: ['@testing-library/jest-dom'],
}
