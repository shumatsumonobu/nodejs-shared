import {validators} from '../../dist/build.mjs';

describe('isNumeric', () => {
  describe('default options', () => {
    test.each([
      ['123', {}, true],
      ['00123', {}, true],
      ['-00123', {}, true],
      ['0', {}, true],
      ['-0', {}, true],
      ['+123', {}, true],
      ['123.123', {}, true],
      ['+000000', {}, true],
      [' ', {}, false],
      ['', {}, false],
      ['.', {}, false],
    ])('isNumeric("%s", %s) returns %s', (value, options, expected) => {
      expect(validators.isNumeric(value, options)).toBe(expected);
    });
  });

  describe('noSymbols option', () => {
    test.each([
      ['123', {noSymbols: true}, true],
      ['00123', {noSymbols: true}, true],
      ['0', {noSymbols: true}, true],
      ['-0', {noSymbols: true}, false],
      ['+000000', {noSymbols: true}, false],
      ['', {noSymbols: true}, false],
      ['+123', {noSymbols: true}, false],
      ['123.123', {noSymbols: true}, false],
      ['-00123', {noSymbols: true}, false],
      [' ', {noSymbols: true}, false],
      ['.', {noSymbols: true}, false],
    ])('isNumeric("%s", %s) returns %s', (value, options, expected) => {
      expect(validators.isNumeric(value, options)).toBe(expected);
    });
  });
});
