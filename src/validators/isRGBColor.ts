import validator from 'validator';

/**
 * Options for RGB color validation.
 * @interface
 */
export interface IsRGBColorOptions {
  /**
   * If `true`, allows percentage values (e.g., `rgb(50%, 50%, 50%)`). Default is `true`.
   */
  includePercentValues?: boolean;
}

/**
 * Checks if a string is a valid RGB or RGBA color value.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isRGBColor('rgb(0, 0, 0)');         // true
 * validators.isRGBColor('rgba(255, 0, 128, 0.5)'); // true
 * validators.isRGBColor('rgb(50%, 50%, 50%)');   // true
 * validators.isRGBColor('#FF0000');              // false (hex, not RGB)
 * @param {string} value The string to validate.
 * @param {IsRGBColorOptions} options Validation options.
 * @return {boolean} `true` if the string is a valid RGB/RGBA color, `false` otherwise.
 */
export default (value: string, options: IsRGBColorOptions = {includePercentValues: true}): boolean => {
  const mergedOptions = {
    includePercentValues: true,
    ...options,
  };
  return validator.isRgbColor(value, mergedOptions.includePercentValues);
}
