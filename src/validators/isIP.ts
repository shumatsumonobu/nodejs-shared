import validator from 'validator';

/**
 * Options for IP address validation.
 * @interface
 */
export interface IsIPOptions {
  /**
   * IP version to validate: `4`, `6`, `"4"`, or `"6"`. Default is `undefined` (accepts both).
   */
  version?: 4|6|'4'|'6';
  /**
   * Allows CIDR range notation (e.g., `"192.168.1.0/24"`) if `true`. Default is `false`.
   */
  allowRange?: boolean;
}

/**
 * Checks if a string is a valid IP address (IPv4 or IPv6), optionally including CIDR range notation.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isIP('192.168.1.1');                   // true
 * validators.isIP('::1');                           // true
 * validators.isIP('192.168.1.1', {version: 4});     // true
 * validators.isIP('192.168.1.0/24', {allowRange: true}); // true
 * validators.isIP('999.999.999.999');               // false
 * @param {string} value The string to validate.
 * @param {IsIPOptions} options Validation options.
 * @return {boolean} `true` if the string is a valid IP address, `false` otherwise.
 */
export default (value: string, options: IsIPOptions = {}): boolean => {
  const mergedOptions = {
    allowRange: false,
    ...options,
  };
  const {version, allowRange} = mergedOptions;
  if (!allowRange)
    return validator.isIP(value, version);
  return validator.isIP(value, version) || validator.isIPRange(value, version);
}
