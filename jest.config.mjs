export default {
  // Run .test.mjs files in the __tests__ directory.
  testMatch: [
    "**/__tests__/**/*.test.?(m)[jt]s?(x)",
  ],

  // Show individual test results.
  verbose: true,

  // Allow 2 minutes per test (ImageMagick operations can be slow).
  testTimeout: 120000,
}
