/**
 * Options for URL validation.
 * @interface
 */
export interface IsURLOptions {
    /**
     * Requires a Top-Level Domain (TLD) if `true`. Default is `true`.
     */
    requireTld?: boolean;
    /**
     * Allows wildcard domains (e.g., `*.example.com`) if `true`. Default is `false`.
     */
    allowWildcard?: boolean;
    /**
     * Allows URL fragments (e.g., `#section`) if `true`. Default is `false`.
     */
    allowFragments?: boolean;
    /**
     * Allows query components (e.g., `?key=value`) if `true`. Default is `false`.
     */
    allowQueryComponents?: boolean;
}
/**
 * Checks if a string is a valid URL. Requires `http` or `https` protocol by default.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isURL('https://example.com');          // true
 * validators.isURL('http://localhost', {requireTld: false}); // true
 * validators.isURL('example.com');                  // false (no protocol)
 * validators.isURL('ftp://example.com');            // false (invalid protocol)
 * @param {string} value The string to validate.
 * @param {IsURLOptions} options Validation options.
 * @return {boolean} `true` if the string is a valid URL, `false` otherwise.
 */
declare const _default: (value: string, options?: IsURLOptions) => boolean;
export default _default;
