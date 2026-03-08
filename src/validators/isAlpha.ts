import validator from 'validator';

/**
 * Options for alphabetic validation.
 * @interface
 */
export interface IsAlphaOptions {
  /**
   * Characters or patterns to ignore during validation.
   * If a string, those specific characters are ignored. If a RegExp, matching patterns are ignored.
   */
  ignore?: string|RegExp;
}

/**
 * Checks if a string contains only alphabetic characters (a-zA-Z), optionally ignoring specified characters.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isAlpha('Hello');                     // true
 * validators.isAlpha('Hello World');               // false
 * validators.isAlpha('Hello World', {ignore: ' '}); // true
 * @param {string} value The string to validate.
 * @param {IsAlphaOptions} options Validation options.
 * @return {boolean} `true` if the string is alphabetic (ignoring specified characters), `false` otherwise.
 */
export default (value: string, options: IsAlphaOptions = {}): boolean => {
  const mergedOptions = {
    ignore: undefined,
    ...options,
  };
  return validator.isAlpha(value, 'en-US', mergedOptions);
}
