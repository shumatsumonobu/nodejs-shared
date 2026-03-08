import validator from 'validator';

/**
 * Options for float validation.
 * @interface
 */
export interface IsFloatOptions {
  /**
   * Minimum allowed value (inclusive).
   */
  min?: number;
  /**
   * Maximum allowed value (inclusive).
   */
  max?: number;
  /**
   * Value must be strictly less than this.
   */
  lt?: number;
  /**
   * Value must be strictly greater than this.
   */
  gt?: number;
}

/**
 * Checks if a string represents a valid floating-point number, optionally within a specified range.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isFloat('1.5');                // true
 * validators.isFloat('-0.5');               // true
 * validators.isFloat('abc');                // false
 * validators.isFloat('5.5', {min: 0, max: 10}); // true
 * validators.isFloat('15', {max: 10});      // false
 * @param {string} value The string to validate.
 * @param {IsFloatOptions} options Validation options with optional range constraints.
 * @return {boolean} `true` if the string is a valid float within the specified range, `false` otherwise.
 */
export default (value: string, options: IsFloatOptions = {}): boolean => {
  // Filter out null/undefined options to prevent issues with validator.isFloat.
  const validatorOptions = Object.entries(options)
    .filter(([, v]) => v != null)
    .reduce((acc, [k, v]) => ({...acc, [k]: v}), {});
  return validator.isFloat(value, validatorOptions);
}
