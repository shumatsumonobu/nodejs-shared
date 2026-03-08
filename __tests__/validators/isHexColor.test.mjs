import {validators} from '../../dist/build.mjs';

describe('isHexColor', () => {
  test.each([
    ['#ff0000ff', true],
    ['#ff0034', true],
    ['#CCCCCC', true],
    ['0f38', true],
    ['fff', true],
    ['#f00', true],
    ['#ff', false],
    ['fff0a', false],
    ['#ff12FG', false],
  ])('isHexColor("%s") returns %s', (value, expected) => {
    expect(validators.isHexColor(value)).toBe(expected);
  });
});
