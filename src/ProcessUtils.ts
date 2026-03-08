import {execSync} from 'node:child_process';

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
  public static getUid(username: string): number {
    try {
      const stdout = execSync(`id -u ${username} 2>/dev/null`);
      const uid = parseInt(stdout.toString().trim(), 10);
      if (isNaN(uid))
        throw new Error(`User ${username} not found.`);
      return uid;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Failed to get uid for ${username}: ${message}`);
    }
  }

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
  public static getGid(groupName: string): number {
    try {
      const stdout = execSync(`getent group ${groupName}|cut -d: -f3 2>/dev/null`);
      const gid = parseInt(stdout.toString().trim(), 10);
      if (isNaN(gid))
        throw new Error(`Group ${groupName} not found.`);
      return gid;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Failed to get gid for ${groupName}: ${message}`);
    }
  }
}
