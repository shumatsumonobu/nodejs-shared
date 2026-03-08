import validator from 'validator';

/**
 * Checks if the given string is a valid HSL color value according to the CSS Colors Level 4 specification.
 * Supports both comma-separated and space-separated formats.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isHSL('hsl(120, 100%, 50%)');  // true
 * validators.isHSL('hsl(120 100% 50%)');    // true
 * validators.isHSL('hsla(120, 100%, 50%, 0.5)'); // true
 * validators.isHSL('rgb(0, 0, 0)');         // false
 * @param {string} value The string to validate.
 * @return {boolean} `true` if the string is a valid HSL color, `false` otherwise.
 */
export default (value: string): boolean => {
  return validator.isHSL(value);
}
