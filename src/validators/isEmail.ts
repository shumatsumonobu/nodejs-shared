import validator from 'validator';

/**
 * Options for email validation.
 * @interface
 */
export interface IsEmailOptions {
  /**
   * Allows `"Display Name <email>"` format if `true`. Default is `false`.
   */
  allowDisplayName?: boolean;
  /**
   * Requires `"Display Name <email>"` format if `true`. Default is `false`.
   */
  requireDisplayName?: boolean;
  /**
   * Allows non-English UTF-8 characters in the local part if `true`. Default is `true`.
   */
  allowUtf8LocalPart?: boolean;
  /**
   * Requires a TLD in the domain part if `true`. Default is `true`.
   */
  requireTld?: boolean;
  /**
   * Rejects emails with domains in this list. Default is `[]`.
   */
  hostBlacklist?: string[];
  /**
   * Only accepts emails with domains in this list. Default is `[]`.
   */
  hostWhitelist?: string[];
}

/**
 * Checks if a string is a valid email address.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isEmail('user@example.com');       // true
 * validators.isEmail('invalid-email');           // false
 * validators.isEmail('user@localhost', {requireTld: false}); // true
 * @param {string} value The string to validate.
 * @param {IsEmailOptions} options Validation options.
 * @return {boolean} `true` if the string is a valid email, `false` otherwise.
 */
export default (value: string, options: IsEmailOptions = {}): boolean => {
  const mergedOptions = {
    allowDisplayName: false,
    requireDisplayName: false,
    allowUtf8LocalPart: true,
    requireTld: true,
    hostBlacklist: [],
    hostWhitelist: [],
    ...options,
  };

  const validatorOptions: validator.IsEmailOptions = {
    allow_display_name: mergedOptions.allowDisplayName,
    require_display_name: mergedOptions.requireDisplayName,
    allow_utf8_local_part: mergedOptions.allowUtf8LocalPart,
    require_tld: mergedOptions.requireTld,
    host_blacklist: mergedOptions.hostBlacklist,
    // Workaround: host_whitelist is missing from @types/validator type definitions.
    host_whitelist: mergedOptions.hostWhitelist as unknown as string[],
    blacklisted_chars: '',
    allow_ip_domain: false,
    ignore_max_length: true,
    domain_specific_validation: false,
  };
  return validator.isEmail(value, validatorOptions);
}
