module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],

  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "react-markdown": "<rootDir>/__mocks__/react-markdown.js",
    "remark-gfm": "<rootDir>/__mocks__/remark-gfm.js",
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },

  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      {
        tsconfig: {
          jsx: "react-jsx",
        },
      },
    ],
  },

  coverageProvider: "v8",
  collectCoverage: true,

  // ✅ Limited scope to avoid 5% coverage issue
  collectCoverageFrom: [
    "src/components/**/*.{ts,tsx}",
    "src/lib/**/*.{ts,tsx}",
    "src/app/api/**/*.{ts,tsx}",

    "!**/__tests__/**",
    "!**/*.test.*",
    "!**/*.spec.*",
    "!**/*.d.ts",
    "!**/__mocks__/**",
  ],

  coverageDirectory: "coverage",
  coverageReporters: ["lcov", "text"],

  testPathIgnorePatterns: ["/node_modules/", "/.next/"],
};
