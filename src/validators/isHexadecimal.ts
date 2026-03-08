import validator from 'validator';

/**
 * Checks if the given string is a valid hexadecimal number (e.g., `"1A2F"`, `"0xFF"`).
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isHexadecimal('DEADBEEF'); // true
 * validators.isHexadecimal('0xFF');     // true
 * validators.isHexadecimal('GHI');      // false
 * @param {string} value The string to validate.
 * @return {boolean} `true` if the string is a valid hexadecimal number, `false` otherwise.
 */
export default (value: string): boolean => {
  return validator.isHexadecimal(value);
}
