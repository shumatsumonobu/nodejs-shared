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
declare const _default: (value: string, options?: IsEmailOptions) => boolean;
export default _default;
