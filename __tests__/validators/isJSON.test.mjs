import {validators} from '../../dist/build.mjs';

describe('isJSON', () => {
  describe('default options', () => {
    test.each([
      ['{"key": "value"}', {}, true],
      ['{}', {}, true],
      ['{key: "value"}', {}, false],
      ['{\'key\': \'value\'}', {}, false],
      ['null', {}, false],
      ['1234', {}, false],
      ['"nope"', {}, false],
    ])('isJSON("%s", %s) returns %s', (value, options, expected) => {
      expect(validators.isJSON(value, options)).toBe(expected);
    });
  });

  describe('allowPrimitives option', () => {
    test.each([
      ['{"key": "value"}', {allowPrimitives: true}, true],
      ['{}', {allowPrimitives: true}, true],
      ['null', {allowPrimitives: true}, true],
      ['false', {allowPrimitives: true}, true],
      ['true', {allowPrimitives: true}, true],
      ['{key: "value"}', {allowPrimitives: true}, false],
      ['{\'key\': \'value\'}', {allowPrimitives: true}, false],
      ['{"key": value}', {allowPrimitives: true}, false],
      ['1234', {allowPrimitives: true}, false],
      ['"nope"', {allowPrimitives: true}, false],
    ])('isJSON("%s", %s) returns %s', (value, options, expected) => {
      expect(validators.isJSON(value, options)).toBe(expected);
    });
  });
});
