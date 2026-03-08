import validator from 'validator';

/**
 * Options for date validation.
 * @interface
 */
export interface IsDateOptions {
  /**
   * Expected date format string. Default is `'YYYY/MM/DD'`.
   */
  format?: string;
  /**
   * If `true`, rejects input that deviates from the specified format. Default is `false`.
   */
  strictMode?: boolean;
  /**
   * Allowed date separator characters. Default is `['/', '-']`.
   */
  delimiters?: string[];
}

/**
 * Checks if a string is a valid date in the specified format.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isDate('2025/03/15');                          // true
 * validators.isDate('2025-03-15');                          // true
 * validators.isDate('15/03/2025', {format: 'DD/MM/YYYY'}); // true
 * validators.isDate('not-a-date');                          // false
 * @param {string} value The string to validate.
 * @param {IsDateOptions} options Validation options.
 * @return {boolean} `true` if the string is a valid date, `false` otherwise.
 */
export default (value: string, options: IsDateOptions = {}): boolean => {
  const mergedOptions = {
    format: 'YYYY/MM/DD',
    strictMode: false,
    delimiters: ['/', '-'],
    ...options,
  };
  return validator.isDate(value, mergedOptions);
}
