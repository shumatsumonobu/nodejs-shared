import validator from 'validator';

/**
 * Checks if the given string is a valid hexadecimal color code (e.g., `"#FF5733"`, `"#fff"`).
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isHexColor('#FF5733');  // true
 * validators.isHexColor('#fff');     // true
 * validators.isHexColor('FF5733');   // true
 * validators.isHexColor('green');    // false
 * @param {string} value The string to validate.
 * @return {boolean} `true` if the string is a valid hex color code, `false` otherwise.
 */
export default (value: string): boolean => {
  return validator.isHexColor(value);
}
