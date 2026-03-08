import validator from 'validator';

/**
 * Options for boolean validation.
 * @interface
 */
export interface IsBooleanOptions {
  /**
   * If `false` (default), strictly matches `['true', 'false', '0', '1']`.
   * If `true`, also matches `'yes'`, `'no'`, and case-insensitive variants (e.g., `'True'`, `'TRUE'`).
   */
  loose?: boolean;
}

/**
 * Checks if a string represents a boolean value.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isBoolean('true');               // true
 * validators.isBoolean('0');                  // true
 * validators.isBoolean('yes');                // false (strict mode)
 * validators.isBoolean('yes', {loose: true}); // true
 * @param {string} value The string to validate.
 * @param {IsBooleanOptions} options Validation options.
 * @return {boolean} `true` if the string is a valid boolean representation, `false` otherwise.
 */
export default (value: string, options: IsBooleanOptions = {loose: false}): boolean => {
  const mergedOptions = {
    loose: false,
    ...options,
  };
  return validator.isBoolean(value, mergedOptions);
}
