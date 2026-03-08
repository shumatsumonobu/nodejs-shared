import validator, {DecimalLocale} from 'validator';

/**
 * Options for decimal number validation.
 * @interface
 */
export interface IsDecimalOptions {
  /**
   * If `true`, requires a decimal point to be present. Default is `false`.
   */
  forceDecimal?: boolean;
  /**
   * Specifies the allowed number of digits after the decimal point.
   * Can be a range (e.g., `"1,3"`), a fixed count (e.g., `"2"`), or a minimum (e.g., `"1,"`).
   * Default is `"1,"`.
   */
  decimalDigits?: string;
}

/**
 * Checks if a string represents a valid decimal number.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isDecimal('1.5');     // true
 * validators.isDecimal('100');     // true
 * validators.isDecimal('1.00003'); // true
 * validators.isDecimal('abc');     // false
 * validators.isDecimal('1', {forceDecimal: true}); // false
 * @param {string} value The string to validate.
 * @param {IsDecimalOptions} options Validation options.
 * @return {boolean} `true` if the string is a valid decimal number, `false` otherwise.
 */
export default (value: string, options: IsDecimalOptions = {}): boolean => {
  const mergedOptions = {
    forceDecimal: false,
    decimalDigits: '1,',
    ...options,
  };

  // Map camelCase options to validator.js's snake_case format.
  const validatorOptions = {
    force_decimal: mergedOptions.forceDecimal,
    decimal_digits: mergedOptions.decimalDigits,
    locale: 'en-US' as DecimalLocale,
  };
  return validator.isDecimal(value, validatorOptions);
}
