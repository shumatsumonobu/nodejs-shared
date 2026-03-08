import validator from 'validator';

/**
 * Checks if the given date string represents a date that is before the specified comparison date.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isBefore('2025-01-01', '2025-12-31'); // true
 * validators.isBefore('2025-12-31', '2025-01-01'); // false
 * @param {string} value The date string to validate.
 * @param {string} comparisonDate The date string to compare against. Defaults to the current date.
 * @return {boolean} `true` if `value` is before `comparisonDate`, `false` otherwise.
 */
export default (value: string, comparisonDate: string = Date().toString()): boolean => {
  return validator.isBefore(value, comparisonDate);
}
