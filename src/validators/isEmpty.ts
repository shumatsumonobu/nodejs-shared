import validator from 'validator';

/**
 * Options for emptiness validation.
 * @interface
 */
export interface IsEmptyOptions {
  /**
   * If `true`, ignores leading and trailing whitespace when checking emptiness. Default is `false`.
   */
  ignoreWhitespace?: boolean;
}

/**
 * Checks if a value is empty. Treats `null`, `undefined`, `NaN`, empty arrays (`[]`), and `false` as empty.
 * For strings, optionally ignores leading and trailing whitespace.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isEmpty('');                          // true
 * validators.isEmpty(null);                        // true
 * validators.isEmpty([]);                          // true
 * validators.isEmpty('hello');                     // false
 * validators.isEmpty('   ', {ignoreWhitespace: true}); // true
 * @param {any} value The value to check.
 * @param {IsEmptyOptions} options Validation options.
 * @return {boolean} `true` if the value is empty, `false` otherwise.
 */
export default (value: any, options: IsEmptyOptions = {}): boolean => {
  const mergedOptions = {
    ignoreWhitespace: false,
    ...options,
  };

  // Handle special empty cases: null, undefined, NaN, empty arrays, and false.
  if (value === null || value === undefined || (typeof value === 'number' && isNaN(value)) || (Array.isArray(value) && value.length === 0) || value === false)
    return true;

  const stringValue = typeof value === 'string' ? value : String(value);
  const trimmedValue = mergedOptions.ignoreWhitespace ? stringValue.trim() : stringValue;
  return validator.isEmpty(trimmedValue, {ignore_whitespace: mergedOptions.ignoreWhitespace});
}
