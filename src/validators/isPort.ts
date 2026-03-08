import validator from 'validator';

/**
 * Checks if the given string is a valid port number (0-65535).
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isPort('8080');  // true
 * validators.isPort('443');   // true
 * validators.isPort('0');     // true
 * validators.isPort('70000'); // false
 * validators.isPort('abc');   // false
 * @param {string} value The string to validate.
 * @return {boolean} `true` if the string is a valid port number, `false` otherwise.
 */
export default (value: string): boolean => {
  return validator.isPort(value);
}
