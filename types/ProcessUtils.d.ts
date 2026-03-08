/**
 * Utility class for retrieving system user and group information on Unix-like operating systems.
 * @hideconstructor
 */
export default class {
    /**
     * Looks up the UID (User ID) for a given username using the system `id` command.
     * @example
     * import {ProcessUtils} from 'nodejs-shared';
     *
     * const uid = ProcessUtils.getUid('www-data'); // 33
     * const uid2 = ProcessUtils.getUid('root');    // 0
     * @param {string} username The username to look up.
     * @return {number} The numeric UID for the given username.
     * @throws {Error} If the username is not found or the lookup fails.
     */
    static getUid(username: string): number;
    /**
     * Looks up the GID (Group ID) for a given group name using the system `getent` command.
     * @example
     * import {ProcessUtils} from 'nodejs-shared';
     *
     * const gid = ProcessUtils.getGid('www-data'); // 33
     * const gid2 = ProcessUtils.getGid('root');    // 0
     * @param {string} groupName The group name to look up.
     * @return {number} The numeric GID for the given group name.
     * @throws {Error} If the group name is not found or the lookup fails.
     */
    static getGid(groupName: string): number;
}
