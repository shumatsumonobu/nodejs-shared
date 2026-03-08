/**
 * Options for Fully Qualified Domain Name (FQDN) validation.
 * @interface
 */
export interface IsFQDNOptions {
    /**
     * Requires a Top-Level Domain (TLD) if `true`. Default is `true`.
     */
    requireTld?: boolean;
    /**
     * Allows wildcard domains (e.g., `*.example.com`) if `true`. Default is `false`.
     */
    allowWildcard?: boolean;
}
/**
 * Checks if a string is a valid Fully Qualified Domain Name (FQDN).
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isFQDN('example.com');           // true
 * validators.isFQDN('sub.example.com');       // true
 * validators.isFQDN('localhost');              // false (no TLD)
 * validators.isFQDN('*.example.com', {allowWildcard: true}); // true
 * @param {string} value The string to validate.
 * @param {IsFQDNOptions} options Validation options.
 * @return {boolean} `true` if the string is a valid FQDN, `false` otherwise.
 */
declare const _default: (value: string, options?: IsFQDNOptions) => boolean;
export default _default;
