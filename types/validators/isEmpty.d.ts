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
declare const _default: (value: any, options?: IsEmptyOptions) => boolean;
export default _default;
