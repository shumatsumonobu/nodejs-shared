import {validators} from '../../dist/build.mjs';

describe('isUppercase', () => {
  test.each([
    ['ABC', true],
    ['ABC123', true],
    ['ALL CAPS IS FUN.', true],
    ['   .', true],
    ['fooBar', false],
    ['123abc', false],
  ])('isUppercase("%s") returns %s', (value, expected) => {
    expect(validators.isUppercase(value)).toBe(expected);
  });
});
