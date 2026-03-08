import {validators} from '../../dist/build.mjs';

describe('isLowercase', () => {
  test.each([
    ['abc', true],
    ['abc123', true],
    ['this is lowercase.', true],
    ['tr竪s 端ber', true],
    ['fooBar', false],
    ['123A', false],
  ])('isLowercase("%s") returns %s', (value, expected) => {
    expect(validators.isLowercase(value)).toBe(expected);
  });
});
