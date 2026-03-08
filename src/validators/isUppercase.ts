import validator from 'validator';

/**
 * Checks if the given string contains only uppercase characters.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isUppercase('HELLO');  // true
 * validators.isUppercase('Hello');  // false
 * validators.isUppercase('hello');  // false
 * @param {string} value The string to validate.
 * @return {boolean} `true` if the string is entirely uppercase, `false` otherwise.
 */
export default (value: string): boolean => {
  return validator.isUppercase(value);
}
