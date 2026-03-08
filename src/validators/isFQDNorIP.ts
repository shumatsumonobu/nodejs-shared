import isFQDN from '~/validators/isFQDN';
import isIP from '~/validators/isIP';

/**
 * Options for FQDN or IP address validation.
 * @interface
 */
export interface IsFQDNorIPOptions {
  /**
   * Requires a Top-Level Domain (TLD) if `true` (FQDN only). Default is `true`.
   */
  requireTld?: boolean;
  /**
   * Allows wildcard domains (e.g., `*.example.com`) if `true` (FQDN only). Default is `false`.
   */
  allowWildcard?: boolean;
  /**
   * IP version to validate: `4`, `6`, `"4"`, or `"6"`. Default is `undefined` (accepts both).
   */
  version?: '4'|'6'|4|6;
  /**
   * Allows IP range notation (e.g., `127.0.0.1/24`) if `true` (IP only). Default is `false`.
   */
  allowRange?: boolean;
}

/**
 * Checks if a string is a valid Fully Qualified Domain Name (FQDN) or IP address (v4 or v6).
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isFQDNorIP('example.com');    // true
 * validators.isFQDNorIP('192.168.1.1');    // true
 * validators.isFQDNorIP('::1');            // true
 * validators.isFQDNorIP('not valid');      // false
 * @param {string} value The string to validate.
 * @param {IsFQDNorIPOptions} options Validation options.
 * @return {boolean} `true` if the string is a valid FQDN or IP address, `false` otherwise.
 */
export default (value: string, options: IsFQDNorIPOptions = {}): boolean => {
  const mergedOptions = {
    requireTld: true,
    allowWildcard: false,
    allowRange: false,
    ...options,
  };

  const fqdnOptions = {
    requireTld: mergedOptions.requireTld,
    allowWildcard: mergedOptions.allowWildcard,
  };
  const ipOptions = {
    version: mergedOptions.version,
    allowRange: mergedOptions.allowRange,
  };
  return isFQDN(value, fqdnOptions) || isIP(value, ipOptions);
}
