import validator from 'validator';

/**
 * Checks if the given value is present in the provided collection (array, string, or object keys).
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isIn('admin', ['admin', 'user', 'guest']); // true
 * validators.isIn('root', ['admin', 'user', 'guest']);  // false
 * validators.isIn('a', 'abc');                          // true
 * @param {string} value The value to search for.
 * @param {any[]|string|object} values The collection to search within. Arrays and strings are searched by value; objects are searched by key.
 * @return {boolean} `true` if the value is found, `false` otherwise.
 */
export default (value: string, values: any[]|string|object): boolean => {
  return validator.isIn(value, values as any);
}
