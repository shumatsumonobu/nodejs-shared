import validator from 'validator';

/**
 * Options for numeric string validation.
 * @interface
 */
export interface IsNumericOptions {
  /**
   * If `true`, rejects strings containing symbols (`+`, `-`, `.`). Default is `false`.
   */
  noSymbols?: boolean;
}

/**
 * Checks if a string contains only numeric characters, optionally excluding symbols.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isNumeric('12345');                  // true
 * validators.isNumeric('+123');                   // true
 * validators.isNumeric('+123', {noSymbols: true}); // false
 * validators.isNumeric('abc');                    // false
 * @param {string} value The string to validate.
 * @param {IsNumericOptions} options Validation options.
 * @return {boolean} `true` if the string is numeric, `false` otherwise.
 */
export default (value: string, options: IsNumericOptions = {}): boolean => {
  const mergedOptions = {
    noSymbols: false,
    ...options,
  };
  return validator.isNumeric(value, {no_symbols: mergedOptions.noSymbols});
}
