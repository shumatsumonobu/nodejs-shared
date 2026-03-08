import validator from 'validator';

/**
 * Options for alphanumeric validation.
 * @interface
 */
export interface IsAlphanumericOptions {
  /**
   * Characters or patterns to ignore during validation.
   * If a string, those specific characters are ignored. If a RegExp, matching patterns are ignored.
   */
  ignore?: string|RegExp;
}

/**
 * Checks if a string contains only alphanumeric characters (a-zA-Z0-9), optionally ignoring specified characters.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isAlphanumeric('abc123');              // true
 * validators.isAlphanumeric('abc 123');             // false
 * validators.isAlphanumeric('abc-123', {ignore: '-'}); // true
 * @param {string} value The string to validate.
 * @param {IsAlphanumericOptions} options Validation options.
 * @return {boolean} `true` if the string is alphanumeric (ignoring specified characters), `false` otherwise.
 */
export default (value: string, options: IsAlphanumericOptions = {}): boolean => {
  const mergedOptions = {
    ignore: undefined,
    ...options,
  };
  return validator.isAlphanumeric(value, 'en-US', mergedOptions);
}
