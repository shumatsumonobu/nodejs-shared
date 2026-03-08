import validator from 'validator';

/**
 * Checks if the given date string represents a date that is after the specified comparison date.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isAfter('2025-12-31', '2025-01-01'); // true
 * validators.isAfter('2025-01-01', '2025-12-31'); // false
 * @param {string} value The date string to validate.
 * @param {string} comparisonDate The date string to compare against. Defaults to the current date.
 * @return {boolean} `true` if `value` is after `comparisonDate`, `false` otherwise.
 */
export default (value: string, comparisonDate: string = Date().toString()): boolean => {
  return validator.isAfter(value, comparisonDate);
}
