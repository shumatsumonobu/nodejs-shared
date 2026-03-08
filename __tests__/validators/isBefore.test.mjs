import {validators} from '../../dist/build.mjs';

// Get the current time difference in hours (assuming your system is configured to your local time)
const timeDifference = new Date().getTimezoneOffset() / -60;

describe('isBefore', () => {
  test.each([
    ['2023-09-04', '2023-09-05', true],
    ['2023-09-04', new Date(2023, 8, 5, timeDifference).toString(), true],
    ['2023-09-04', '2023-09-04', false],
    ['2023-09-04', new Date(2023, 8, 4, timeDifference).toString(), false],
    ['2023-09-04', '2023-09-03', false],
    ['2023-09-04', new Date(2023, 8, 3, timeDifference).toString(), false],
  ])('isBefore("%s", "%s") returns %s', (value, comparisonDate, expected) => {
    expect(validators.isBefore(value, comparisonDate)).toBe(expected);
  });
});
