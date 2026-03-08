import {validators} from '../../dist/build.mjs';

describe('isAlphanumeric', () => {
  describe('with ignore option as string', () => {
    test.each([
      ['abc123', {}, true],
      ['ABC11', {}, true],
      ['abc123', {}, true],
      ['ABC11', {}, true],
      ['Hello@123', {ignore: '@_- '}, true],
      ['this is a valid alphaNumeric string', {ignore: '@_- '}, true],
      ['En-US @ alpha_numeric', {ignore: '@_- '}, true],
      ['In*Valid', {ignore: '@_- '}, false],
      ['hello$123', {ignore: '@_- '}, false],
      ['{invalid}', {ignore: '@_- '}, false],
    ])('isAlphanumeric("%s", %j) returns %s', (value, options, expected) => {
      expect(validators.isAlphanumeric(value, options)).toBe(expected);
    });
  });

  describe('with ignore option as regex', () => {
    test.each([
      ['en-US', {ignore: /[\s/-]/g}, true],
      ['this is a valid alphaNumeric string', {ignore: /[\s/-]/g}, true],
      ['INVALID$ AlphaNum Str', {ignore: /[\s/-]/g}, false],
      ['hello@123', {ignore: /[\s/-]/g}, false],
      ['abc*123', {ignore: /[\s/-]/g}, false],
    ])('isAlphanumeric("%s", %j) returns %s', (value, options, expected) => {
      expect(validators.isAlphanumeric(value, options)).toBe(expected);
    });
  });
});
