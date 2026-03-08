/**
 * Options for integer validation.
 * @interface
 */
export interface IsIntOptions {
    /**
     * Allows leading zeros (e.g., `"01"`) if `true`. Default is `false`.
     */
    allowLeadingZeroes?: boolean;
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
 * Checks if a string represents a valid integer, optionally within a specified range.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isInt('42');                    // true
 * validators.isInt('-10');                   // true
 * validators.isInt('3.14');                  // false
 * validators.isInt('5', {min: 1, max: 10}); // true
 * validators.isInt('01', {allowLeadingZeroes: true}); // true
 * @param {string} value The string to validate.
 * @param {IsIntOptions} options Validation options.
 * @return {boolean} `true` if the string is a valid integer, `false` otherwise.
 */
declare const _default: (value: string, options?: IsIntOptions) => boolean;
export default _default;
