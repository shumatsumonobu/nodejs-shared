import validator from 'validator';

/**
 * Options for string length validation.
 * @interface
 */
export interface IsLengthOptions {
  /**
   * Minimum allowed length (inclusive). Default is `0`.
   */
  min?: number;
  /**
   * Maximum allowed length (inclusive).
   */
  max?: number;
}

/**
 * Checks if the length of a string falls within the specified range.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isLength('hello', {min: 1, max: 10}); // true
 * validators.isLength('', {min: 1});                // false
 * validators.isLength('ab', {max: 5});              // true
 * @param {string} value The string to validate.
 * @param {IsLengthOptions} options Validation options.
 * @return {boolean} `true` if the string length is within the specified range, `false` otherwise.
 */
export default (value: string, options: IsLengthOptions = {}): boolean => {
  const mergedOptions = {
    min: 0,
    ...options,
  };
  return validator.isLength(value, mergedOptions);
}
