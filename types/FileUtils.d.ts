import fs from 'node:fs';
import { Buffer } from 'node:buffer';
import { GlobOptions } from 'glob';
/**
 * Options for creating a directory.
 * @interface
 */
export interface MakeDirectoryOptions {
    /**
     * The file mode (permissions) for the directory. Default is `0o755`.
     */
    mode?: number;
    /**
     * Ownership information for the directory.
     */
    owner?: {
        /**
         * The username of the owner.
         */
        username?: string;
        /**
         * The group name of the owner.
         */
        groupName?: string;
    };
}
/**
 * Options for writing a file. Extends Node.js's `fs.WriteFileOptions`.
 * @interface
 */
export interface WriteOptions extends Extract<fs.WriteFileOptions, object> {
    /**
     * The file mode (permissions). Default is `0o755`.
     */
    mode?: number;
    /**
     * Ownership information for the file.
     */
    owner?: {
        /**
         * The username of the owner.
         */
        username?: string;
        /**
         * The group name of the owner.
         */
        groupName?: string;
    };
}
/**
 * Utility class for common file system operations such as reading, writing, copying, and deleting files and directories.
 * @hideconstructor
 */
export default class {
    /**
     * Extracts the file name from a file path, optionally including the extension.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.basename('/home/user/documents/report.pdf');       // 'report'
     * FileUtils.basename('/home/user/documents/report.pdf', true); // 'report.pdf'
     * @param {string} filePath The file path.
     * @param {boolean} withExtension Whether to include the file extension (default: false).
     * @return {string} The file name.
     */
    static basename(filePath: string, withExtension?: boolean): string;
    /**
     * Changes file or directory permissions.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * // Set read/write/execute for owner, read/execute for group and others.
     * FileUtils.changePermission('/var/www/html/index.html', 0o755);
     *
     * // Set read/write for owner, read-only for group and others.
     * FileUtils.changePermission('/etc/config.json', 0o644);
     * @param {string} filePath The path of the file or directory.
     * @param {number} mode The new permissions (default: 0o755).
     * @throws {Error} If an error occurs during permission change.
     */
    static changePermission(filePath: string, mode?: number): void;
    /**
     * Changes the owner and/or group of a file or directory.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * // Change the owner to 'www-data'.
     * FileUtils.changeOwner('/var/www/html/index.html', 'www-data');
     *
     * // Change the owner and group to 'nginx'.
     * FileUtils.changeOwner('/var/log/app.log', 'nginx', 'nginx');
     * @param {string} filePath The path of the file or directory.
     * @param {string} username The new owner's username.
     * @param {string|undefined} groupName The new group's name. If undefined, the group will not be changed.
     * @throws {Error} If an error occurs during ownership change or user/group lookup.
     */
    static changeOwner(filePath: string, username: string, groupName?: string): void;
    /**
     * Copies a file or directory recursively.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * // Copy a single file.
     * FileUtils.copy('/tmp/backup.sql', '/var/backups/backup.sql');
     *
     * // Copy an entire directory recursively.
     * FileUtils.copy('/home/user/project', '/tmp/project-backup');
     * @param {string} sourcePath The path of the source file or directory.
     * @param {string} destinationPath The path of the destination.
     * @throws {Error} If an error occurs during copying.
     */
    static copy(sourcePath: string, destinationPath: string): void;
    /**
     * Deletes a directory and all of its contents recursively.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.deleteDirectory('/tmp/session-cache');
     * @param {string} directoryPath The path of the directory to delete.
     * @throws {Error} If an error occurs during directory deletion.
     */
    static deleteDirectory(directoryPath: string): void;
    /**
     * Deletes a file. Does nothing if the file does not exist.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.deleteFile('/tmp/upload-12345.tmp');
     * @param {string} filePath The path of the file to delete.
     * @throws {Error} If an error occurs during file deletion.
     */
    static deleteFile(filePath: string): void;
    /**
     * Checks if a file or directory exists at the given path.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * const configExists = FileUtils.exists('/etc/app/config.json');
     * // true or false
     * @param {string} filePath The path of the file or directory.
     * @return {boolean} `true` if the file or directory exists, `false` otherwise.
     */
    static exists(filePath: string): boolean;
    /**
     * Finds files and directories matching a glob pattern. Uses the `glob` npm package internally.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * // Find all files in the specified directory.
     * FileUtils.glob('src/*.*');
     * // ['src/index.ts', 'src/utils.ts']
     *
     * // Find all TypeScript files in a directory.
     * FileUtils.glob('src/*.ts');
     * // ['src/index.ts', 'src/Browser.ts', ...]
     *
     * // Find files using a custom working directory.
     * FileUtils.glob('*.json', {cwd: '/app/config'});
     * // ['settings.json', 'package.json']
     * @param {string} pattern The glob pattern to match.
     * @param {GlobOptions} options Optional glob options (see `glob.GlobOptions`).
     * @return {string[]} An array of paths of the matched files and directories.
     */
    static glob(pattern: string, options?: GlobOptions): string[];
    /**
     * Extracts the file extension from a file path, without the leading dot.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.getExtension('document.pdf');  // 'pdf'
     * FileUtils.getExtension('archive.tar.gz'); // 'gz'
     * FileUtils.getExtension('Makefile');        // undefined
     * @param {string} filePath The path of the file.
     * @return {string|undefined} The file extension without the dot, or `undefined` if there is no extension.
     */
    static getExtension(filePath: string): string | undefined;
    /**
     * Gets the file's last modification time as a Unix timestamp (seconds since epoch).
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * const mtime = FileUtils.getFilemtime('/var/log/app.log');
     * // 1700000000
     * @param {string} filePath The path of the file.
     * @return {number} The last modification time as a Unix timestamp.
     * @throws {Error} If the file does not exist or an error occurs during stat retrieval.
     */
    static getFilemtime(filePath: string): number;
    /**
     * Returns the path to the system's temporary directory.
     * Uses the `TMPDIR` environment variable if set, otherwise falls back to `os.tmpdir()`.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.getTmpDirectory(); // '/tmp'
     * @return {string} The path to the temporary directory (without trailing slash).
     */
    static getTmpDirectory(): string;
    /**
     * Generates a unique temporary file path with an optional extension.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.getTmpPath();      // '/tmp/a1b2c3d4e5f6'
     * FileUtils.getTmpPath('txt'); // '/tmp/f7g8h9i0j1k2.txt'
     * FileUtils.getTmpPath('png'); // '/tmp/m3n4o5p6q7r8.png'
     * @param {string} extension The file extension to append (optional, without the leading dot).
     * @return {string} A unique temporary file path.
     */
    static getTmpPath(extension?: string): string;
    /**
     * Checks if a string is a valid base64 encoded string.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.isBase64('SGVsbG8gV29ybGQ='); // true
     * FileUtils.isBase64('not-base64!');       // false
     * @param {string} str The string to check.
     * @return {boolean} `true` if the string is valid base64, `false` otherwise.
     */
    static isBase64(str: string): boolean;
    /**
     * Checks if a path points to a directory.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.isDirectory('/home/user/documents'); // true
     * FileUtils.isDirectory('/home/user/file.txt');  // false
     * @param {string} directoryPath The path to check.
     * @return {boolean} `true` if the path is a directory, `false` otherwise.
     * @throws {Error} If the path does not exist.
     */
    static isDirectory(directoryPath: string): boolean;
    /**
     * Checks if a path points to a file. Returns `false` if the path does not exist or is a directory.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.isFile('/etc/hosts');          // true
     * FileUtils.isFile('/etc');                // false
     * FileUtils.isFile('/nonexistent/file');   // false
     * @param {string} filePath The path to check.
     * @return {boolean} `true` if the path is a file, `false` otherwise.
     */
    static isFile(filePath: string): boolean;
    /**
     * Checks if a string is a syntactically valid file system path.
     * This validates the string format only (checking for invalid characters and empty strings).
     * It does not check whether the path actually exists on disk.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.isPath('/home/user/file.txt');  // true
     * FileUtils.isPath('relative/path.js');     // true
     * FileUtils.isPath('file<name>.txt');       // false (contains invalid characters)
     * FileUtils.isPath('');                     // false
     * @param {string} str The string to check.
     * @return {boolean} `true` if the string is a valid file system path, `false` otherwise.
     */
    static isPath(str: string): boolean;
    /**
     * Creates a directory recursively, including any necessary parent directories.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * // Create a nested directory structure.
     * FileUtils.makeDirectory('/var/www/app/uploads');
     *
     * // Create a directory with custom permissions and ownership.
     * FileUtils.makeDirectory('/var/www/app/logs', {mode: 0o644, owner: {username: 'nginx', groupName: 'nginx'}});
     * @param {string} directoryPath The path of the directory to create.
     * @param {MakeDirectoryOptions} options Options for directory creation.
     * @throws {Error} If an error occurs during directory creation or changing ownership.
     */
    static makeDirectory(directoryPath: string, options?: MakeDirectoryOptions): void;
    /**
     * Creates a temporary directory with a unique name.
     * Uses the `TMPDIR` environment variable if set, otherwise falls back to `os.tmpdir()`.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * const tmpDir = FileUtils.makeTmpDirectory();
     * // '/tmp/3msbsb19l6c0a8pi'
     * @param {MakeDirectoryOptions} options Options for directory creation.
     * @return {string} The path of the created temporary directory.
     * @throws {Error} If an error occurs during directory creation.
     */
    static makeTmpDirectory(options?: MakeDirectoryOptions): string;
    /**
     * Reads the content of a file and returns it as a base64 encoded string.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * const base64 = FileUtils.readAsBase64('/path/to/image.jpg');
     * // 'iVBORw0KGgoAAAANSUhEUgAA...'
     * @param {string} filePath The path of the file to read.
     * @return {string} The file content as a base64 encoded string.
     * @throws {Error} If an error occurs during file reading.
     */
    static readAsBase64(filePath: string): string;
    /**
     * Reads a file and returns its content as a data URL string.
     * The MIME type is automatically detected from the file extension.
     * SVG files are encoded using URI encoding; all other files use base64 encoding.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * const dataUrl = FileUtils.readAsDataUrl('/path/to/image.png');
     * // 'data:image/png;base64,iVBORw0KGgo...'
     * @param {string} filePath The path of the file to read.
     * @return {string} The data URL string.
     * @throws {Error} If an error occurs during file reading or data URL generation.
     */
    static readAsDataUrl(filePath: string): string;
    /**
     * Reads a JSON file and parses its content into an object.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * const config = FileUtils.readAsJson<{port: number}>('/etc/app/config.json');
     * // {port: 3000}
     * @param {string} filePath The path of the JSON file to read.
     * @return {T} The parsed JSON object.
     * @throws {Error} If an error occurs during file reading or JSON parsing.
     * @template T The expected type of the parsed JSON object.
     */
    static readAsJson<T>(filePath: string): T;
    /**
     * Reads the content of a file as a UTF-8 string.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * const content = FileUtils.readAsString('/path/to/file.txt');
     * @param {string} filePath The path of the file to read.
     * @return {string} The content of the file as a string.
     * @throws {Error} If an error occurs during file reading.
     */
    static readAsString(filePath: string): string;
    /**
     * Renames (moves) a file or directory.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * FileUtils.rename('/tmp/data.csv', '/tmp/data-processed.csv');
     * FileUtils.rename('/tmp/old-dir', '/tmp/new-dir');
     * @param {string} sourcePath The original path of the file or directory.
     * @param {string} destinationPath The new path of the file or directory.
     * @throws {Error} If an error occurs during renaming.
     */
    static rename(sourcePath: string, destinationPath: string): void;
    /**
     * Writes content to a file. Automatically creates parent directories if they do not exist.
     * @example
     * import {FileUtils} from 'nodejs-shared';
     *
     * // Write a string to a file.
     * FileUtils.write('/var/log/app.log', 'Application started.');
     *
     * // Write a Buffer to a file.
     * const buffer = Buffer.from([0x48, 0x65, 0x6c, 0x6c, 0x6f]);
     * FileUtils.write('/tmp/binary.dat', buffer);
     *
     * // Write with custom permissions and ownership.
     * FileUtils.write('/var/www/index.html', '<html></html>', {mode: 0o644, owner: {username: 'www-data'}});
     * @param {string} filePath The path of the file to write to.
     * @param {string|Buffer} content The content to write to the file. Defaults to an empty string.
     * @param {WriteOptions} options Optional settings for file writing, including standard `fs.WriteFileOptions`.
     * @throws {Error} If an error occurs during file writing, directory creation, or permission/owner changes.
     */
    static write(filePath: string, content?: string | Buffer, options?: WriteOptions): void;
}
