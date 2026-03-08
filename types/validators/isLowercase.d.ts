/**
 * Checks if the given string contains only lowercase characters.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isLowercase('hello');  // true
 * validators.isLowercase('Hello');  // false
 * validators.isLowercase('HELLO');  // false
 * @param {string} value The string to validate.
 * @return {boolean} `true` if the string is entirely lowercase, `false` otherwise.
 */
declare const _default: (value: string) => boolean;
export default _default;
