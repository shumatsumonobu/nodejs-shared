import validator from 'validator';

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
export default (value: string, options: IsFQDNOptions = {}): boolean => {
  const mergedOptions = {
    requireTld: true,
    allowWildcard: false,
    ...options,
  };

  const validatorOptions = {
    require_tld: mergedOptions.requireTld,
    allow_underscores: false,
    allow_trailing_dot: false,
    allow_numeric_tld: false,
    allow_wildcard: mergedOptions.allowWildcard,
  };
  return validator.isFQDN(value, validatorOptions);
}
