import {validators} from '../../dist/build.mjs';

describe('isEmpty', () => {
  // -- default options --
  test.each([
    ['', {}, true],
    [undefined, {}, true],
    [null, {}, true],
    [[], {}, true],
    [NaN, {}, true],
    [' ', {}, false],
    ['foo', {}, false],
    ['3', {}, false],
  ])('isEmpty(%s, %o) returns %s', (value, options, expected) => {
    expect(validators.isEmpty(value, options)).toBe(expected);
  });

  // -- ignoreWhitespace: false --
  describe('ignoreWhitespace: false', () => {
    test.each([
      ['', {ignoreWhitespace: false}, true],
      [' ', {ignoreWhitespace: false}, false],
      ['foo', {ignoreWhitespace: false}, false],
      ['3', {ignoreWhitespace: false}, false],
    ])('isEmpty(%s, %o) returns %s', (value, options, expected) => {
      expect(validators.isEmpty(value, options)).toBe(expected);
    });
  });

  // -- ignoreWhitespace: true --
  describe('ignoreWhitespace: true', () => {
    test.each([
      ['', {ignoreWhitespace: true}, true],
      [' ', {ignoreWhitespace: true}, true],
      ['foo', {ignoreWhitespace: true}, false],
      ['3', {ignoreWhitespace: true}, false],
    ])('isEmpty(%s, %o) returns %s', (value, options, expected) => {
      expect(validators.isEmpty(value, options)).toBe(expected);
    });
  });
});
