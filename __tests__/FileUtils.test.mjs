import path from 'node:path';
import fs from 'node:fs';
import url from 'node:url';
import os from 'node:os';
import moment from 'moment';
import {FileUtils} from '../dist/build.mjs';
import octalToPermissions from './support/octalToPermissions.mjs';
import loadEnvironmentVariables from './support/loadEnvironmentVariables.mjs';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const fixturesDir = `${__dirname}/fixtures`;
const outputsDir = `${__dirname}/outputs`;

// Load environment variables from .env file before running tests.
loadEnvironmentVariables();

describe('FileUtils', () => {
  describe('basename', () => {
    test('returns file name without extension by default', () => {
      expect(FileUtils.basename('/path/to/file.txt')).toBe('file');
    });

    test('returns file name with extension when specified', () => {
      expect(FileUtils.basename('/path/to/file.txt', true)).toBe('file.txt');
    });
  });

  describe('changePermission', () => {
    test('changes file permissions to the specified mode', () => {
      const filePath = path.join(fixturesDir, 'placeholder.txt');
      const mode = 0o777;
      FileUtils.changePermission(filePath, mode);
      expect(octalToPermissions(fs.statSync(filePath).mode)).toBe(octalToPermissions(mode));
    });

    test('uses default mode 0o755 when no mode is specified', () => {
      const filePath = path.join(fixturesDir, 'placeholder.txt');
      FileUtils.changePermission(filePath);
      expect(octalToPermissions(fs.statSync(filePath).mode)).toBe(octalToPermissions(0o755));
    });

    test('throws an error for a nonexistent file', () => {
      expect(() => FileUtils.changePermission('/path/to/nonexistent/file.txt', 0o777)).toThrow();
    });
  });

  describe('changeOwner', () => {
    test('changes both owner and group', () => {
      const filePath = path.join(fixturesDir, 'placeholder.txt');
      FileUtils.changeOwner(filePath, 'nginx', 'nginx');
      const stats = fs.statSync(filePath);
      expect(stats.uid).toBe(992);
      expect(stats.gid).toBe(992);
    });

    test('changes owner only, preserving the original group', () => {
      const filePath = path.join(fixturesDir, 'placeholder-alt.txt');
      const originalGid = fs.statSync(filePath).gid;
      FileUtils.changeOwner(filePath, 'nginx');
      const stats = fs.statSync(filePath);
      expect(stats.uid).toBe(992);
      expect(stats.gid).toBe(originalGid);
    });

    test('throws an error for a nonexistent user', () => {
      const filePath = path.join(fixturesDir, 'placeholder.txt');
      expect(() => FileUtils.changeOwner(filePath, 'nonexistentuser', 'nginx')).toThrow();
    });

    test('throws an error for a nonexistent group', () => {
      const filePath = path.join(fixturesDir, 'placeholder.txt');
      expect(() => FileUtils.changeOwner(filePath, 'nginx', 'nonexistentgroup')).toThrow();
    });
  });

  describe('copy', () => {
    const sourceFile = '/tmp/source.txt';
    const sourceDir = '/tmp/source';
    const destFile = '/tmp/dest.txt';
    const destDir = '/tmp/dest';

    beforeAll(() => {
      fs.writeFileSync(sourceFile, 'Hello, world!');
      fs.mkdirSync(sourceDir, {recursive: true});
      fs.writeFileSync(path.join(sourceDir, 'file-in-dir.txt'), 'test content');
    });

    afterAll(() => {
      fs.unlinkSync(sourceFile);
      fs.rmSync(sourceDir, {recursive: true, force: true});
      fs.rmSync(destFile, {force: true});
      fs.rmSync(destDir, {recursive: true, force: true});
    });

    test('copies a file', () => {
      FileUtils.copy(sourceFile, destFile);
      expect(fs.existsSync(destFile)).toBe(true);
    });

    test('copies a directory recursively', () => {
      FileUtils.copy(sourceDir, destDir);
      expect(fs.existsSync(destDir)).toBe(true);
      expect(fs.existsSync(path.join(destDir, 'file-in-dir.txt'))).toBe(true);
    });
  });

  describe('deleteDirectory', () => {
    const dirPath = '/tmp/test-delete-directory';

    beforeAll(() => {
      fs.mkdirSync(dirPath, {recursive: true});
    });

    afterAll(() => {
      fs.rmSync(dirPath, {recursive: true, force: true});
    });

    test('removes the directory', () => {
      FileUtils.deleteDirectory(dirPath);
      expect(fs.existsSync(dirPath)).toBe(false);
    });
  });

  describe('deleteFile', () => {
    const filePath = '/tmp/test-delete-file.txt';

    beforeAll(() => {
      fs.writeFileSync(filePath, 'Hello, world!');
    });

    afterAll(() => {
      try { fs.unlinkSync(filePath); } catch {}
    });

    test('removes the file', () => {
      FileUtils.deleteFile(filePath);
      expect(fs.existsSync(filePath)).toBe(false);
    });
  });

  describe('exists', () => {
    const existingFile = '/tmp/test-exists-file.txt';

    beforeAll(() => {
      fs.writeFileSync(existingFile, 'Hello, world!');
    });

    afterAll(() => {
      fs.unlinkSync(existingFile);
    });

    test('returns true when the file exists', () => {
      expect(FileUtils.exists(existingFile)).toBe(true);
    });

    test('returns false when the file does not exist', () => {
      expect(FileUtils.exists('/path/to/nonexistent-file.txt')).toBe(false);
    });
  });

  describe('getExtension', () => {
    test('returns the file extension', () => {
      expect(FileUtils.getExtension('file.txt')).toBe('txt');
      expect(FileUtils.getExtension('/path/to/another.file.js')).toBe('js');
    });

    test('returns undefined for a file without an extension', () => {
      expect(FileUtils.getExtension('file')).toBeUndefined();
      expect(FileUtils.getExtension('/path/to/file')).toBeUndefined();
    });

    test('returns undefined for a dotfile', () => {
      expect(FileUtils.getExtension('.gitignore')).toBeUndefined();
    });
  });

  describe('getFilemtime', () => {
    const filePath = '/tmp/test-file-mtime.txt';

    beforeAll(() => {
      fs.writeFileSync(filePath, 'Hello, world!');
      const targetTime = moment('2024-05-06T18:00:00.000Z').toDate();
      fs.utimesSync(filePath, targetTime, targetTime);
    });

    afterAll(() => {
      fs.unlinkSync(filePath);
    });

    test('returns the file modification time as a Unix timestamp', () => {
      const expected = moment('2024-05-06T18:00:00.000Z').unix();
      expect(FileUtils.getFilemtime(filePath)).toBe(expected);
    });

    test('throws an error for a nonexistent file', () => {
      expect(() => FileUtils.getFilemtime('/path/to/nonexistent-file.txt')).toThrow();
    });
  });

  describe('getTmpDirectory', () => {
    const originalTmpDir = process.env.TMPDIR;

    afterEach(() => {
      process.env.TMPDIR = originalTmpDir;
    });

    test('returns the TMPDIR environment variable when set', () => {
      process.env.TMPDIR = '/custom/tmp/dir';
      expect(FileUtils.getTmpDirectory()).toBe('/custom/tmp/dir');
    });

    test('falls back to os.tmpdir() when TMPDIR is not set', () => {
      delete process.env.TMPDIR;
      expect(FileUtils.getTmpDirectory()).toBe(os.tmpdir());
    });

    test('removes trailing slashes from the path', () => {
      process.env.TMPDIR = '/custom/tmp/dir/';
      expect(FileUtils.getTmpDirectory()).toBe('/custom/tmp/dir');
    });
  });

  describe('getTmpPath', () => {
    test('returns a temporary file path with a random name', () => {
      expect(FileUtils.getTmpPath()).toMatch(/^\/(tmp|var\/tmp)\/[a-z0-9]+$/);
    });

    test('appends the specified extension', () => {
      expect(FileUtils.getTmpPath('txt')).toMatch(/^\/(tmp|var\/tmp)\/[a-z0-9]+\.txt$/);
    });
  });

  describe('glob', () => {
    const dirPath = '/tmp/test-glob-dir';

    beforeAll(() => {
      fs.mkdirSync(dirPath, {recursive: true});
      ['file1.txt', 'file2.txt', 'subdir/file3.txt', 'subdir/file4.jpg'].forEach(file => {
        const fullPath = path.join(dirPath, file);
        fs.mkdirSync(path.dirname(fullPath), {recursive: true});
        fs.writeFileSync(fullPath, '');
      });
    });

    afterAll(() => {
      fs.rmSync(dirPath, {recursive: true, force: true});
    });

    test('returns files matching a glob pattern', () => {
      const expected = [
        path.join(dirPath, 'file1.txt'),
        path.join(dirPath, 'file2.txt'),
        path.join(dirPath, 'subdir', 'file3.txt'),
      ];
      expect(FileUtils.glob(`${dirPath}/**/*.txt`).sort()).toEqual(expected.sort());
    });

    test('matches specific file types', () => {
      const expected = [path.join(dirPath, 'subdir', 'file4.jpg')];
      expect(FileUtils.glob(`${dirPath}/**/*.jpg`)).toEqual(expected);
    });

    test('returns an empty array when no files match', () => {
      expect(FileUtils.glob(`${dirPath}/**/*.pdf`)).toEqual([]);
    });

    test('supports cwd option for relative patterns', () => {
      const results = FileUtils.glob('**/*.txt', {cwd: dirPath});
      expect(results.sort()).toEqual(['file1.txt', 'file2.txt', 'subdir/file3.txt'].sort());
    });

    test('supports ignore option to exclude patterns', () => {
      const results = FileUtils.glob(`${dirPath}/**/*.txt`, {ignore: [`${dirPath}/subdir/**`]});
      expect(results.sort()).toEqual([
        path.join(dirPath, 'file1.txt'),
        path.join(dirPath, 'file2.txt'),
      ].sort());
    });
  });

  describe('isBase64', () => {
    test('returns true for valid base64 strings', () => {
      expect(FileUtils.isBase64('SGVsbG8gd29ybGQh')).toBe(true);
      expect(FileUtils.isBase64('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAWcAAAAFElDQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=')).toBe(true);
    });

    test('returns false for invalid base64 strings', () => {
      expect(FileUtils.isBase64('This is not base64')).toBe(false);
      expect(FileUtils.isBase64('iVBORw0KGgoAAAANSUhEU')).toBe(false);
    });
  });

  describe('isDirectory', () => {
    const dirPath = '/tmp/test-is-directory';
    const filePath = path.join(dirPath, 'test-file.txt');

    beforeAll(() => {
      fs.mkdirSync(dirPath);
      fs.writeFileSync(filePath, 'Hello, world!');
    });

    afterAll(() => {
      fs.rmSync(dirPath, {recursive: true, force: true});
    });

    test('returns true for a directory', () => {
      expect(FileUtils.isDirectory(dirPath)).toBe(true);
    });

    test('returns false for a file', () => {
      expect(FileUtils.isDirectory(filePath)).toBe(false);
    });

    test('throws an error for a nonexistent path', () => {
      expect(() => FileUtils.isDirectory('/path/to/nonexistent')).toThrow();
    });
  });

  describe('isFile', () => {
    const dirPath = '/tmp/test-is-file';
    const filePath = path.join(dirPath, 'test-file.txt');

    beforeAll(() => {
      fs.mkdirSync(dirPath);
      fs.writeFileSync(filePath, 'Hello, world!');
    });

    afterAll(() => {
      fs.rmSync(dirPath, {recursive: true, force: true});
    });

    test('returns true for a file', () => {
      expect(FileUtils.isFile(filePath)).toBe(true);
    });

    test('returns false for a directory', () => {
      expect(FileUtils.isFile(dirPath)).toBe(false);
    });

    test('returns false for a nonexistent path', () => {
      expect(FileUtils.isFile('/path/to/nonexistent-file.txt')).toBe(false);
    });
  });

  describe('isPath', () => {
    test('returns true for valid file paths', () => {
      expect(FileUtils.isPath('/path/to/file.txt')).toBe(true);
      expect(FileUtils.isPath('relative/path/to/file.txt')).toBe(true);
      expect(FileUtils.isPath('file.txt')).toBe(true);
      expect(FileUtils.isPath('./file.txt')).toBe(true);
      expect(FileUtils.isPath('../file.txt')).toBe(true);
      expect(FileUtils.isPath('~/file.txt')).toBe(true);
    });

    test('returns false for invalid paths', () => {
      expect(FileUtils.isPath('')).toBe(false);
      expect(FileUtils.isPath(' ')).toBe(false);
      expect(FileUtils.isPath('path/to/file*.txt')).toBe(false);
      expect(FileUtils.isPath('path/to/file?.txt')).toBe(false);
      expect(FileUtils.isPath('path/to/file<.txt')).toBe(false);
      expect(FileUtils.isPath('path/to/file>.txt')).toBe(false);
      expect(FileUtils.isPath('path/to/file|.txt')).toBe(false);
      expect(FileUtils.isPath('path/to/file\0.txt')).toBe(false);
      expect(FileUtils.isPath(123)).toBe(false);
    });
  });

  describe('makeDirectory', () => {
    const dirPath = '/tmp/test-make-directory';

    afterEach(() => {
      if (fs.existsSync(dirPath))
        fs.rmSync(dirPath, {recursive: true, force: true});
    });

    test('creates a directory with default permissions (0o755)', () => {
      FileUtils.makeDirectory(dirPath);
      expect(fs.existsSync(dirPath)).toBe(true);
      expect(octalToPermissions(fs.statSync(dirPath).mode)).toBe(octalToPermissions(0o755));
    });

    test('creates a directory with custom permissions', () => {
      FileUtils.makeDirectory(dirPath, {mode: 0o700});
      expect(fs.existsSync(dirPath)).toBe(true);
      expect(octalToPermissions(fs.statSync(dirPath).mode)).toBe(octalToPermissions(0o700));
    });

    test('creates a directory with specified owner and group', () => {
      FileUtils.makeDirectory(dirPath, {owner: {username: 'nginx', groupName: 'nginx'}});
      expect(fs.existsSync(dirPath)).toBe(true);
      const stats = fs.statSync(dirPath);
      expect(stats.uid).toBe(992);
      expect(stats.gid).toBe(992);
    });
  });

  describe('makeTmpDirectory', () => {
    let createdTmpDir;

    afterEach(() => {
      if (createdTmpDir && fs.existsSync(createdTmpDir))
        fs.rmSync(createdTmpDir, {recursive: true, force: true});
    });

    test('creates a temporary directory with a unique name', () => {
      createdTmpDir = FileUtils.makeTmpDirectory();
      expect(createdTmpDir).toMatch(/^\/(tmp|var\/tmp)\/[a-z0-9]+$/);
      expect(fs.existsSync(createdTmpDir)).toBe(true);
    });

    test('creates a temporary directory with custom permissions', () => {
      createdTmpDir = FileUtils.makeTmpDirectory({mode: 0o700});
      expect(fs.existsSync(createdTmpDir)).toBe(true);
      expect(octalToPermissions(fs.statSync(createdTmpDir).mode)).toBe(octalToPermissions(0o700));
    });

    test('creates a temporary directory with specified owner and group', () => {
      createdTmpDir = FileUtils.makeTmpDirectory({owner: {username: 'nginx', groupName: 'nginx'}});
      expect(fs.existsSync(createdTmpDir)).toBe(true);
      const stats = fs.statSync(createdTmpDir);
      expect(stats.uid).toBe(992);
      expect(stats.gid).toBe(992);
    });
  });

  describe('readAsBase64', () => {
    const filePath = '/tmp/test-read-base64.txt';

    beforeAll(() => {
      fs.writeFileSync(filePath, 'Hello, world!');
    });

    afterAll(() => {
      fs.unlinkSync(filePath);
    });

    test('reads the file content as a base64 string', () => {
      expect(FileUtils.readAsBase64(filePath)).toBe(Buffer.from('Hello, world!').toString('base64'));
    });
  });

  describe('readAsDataUrl', () => {
    const filePath = '/tmp/test-read-dataurl.txt';

    beforeAll(() => {
      fs.writeFileSync(filePath, 'Hello, world!');
    });

    afterAll(() => {
      fs.unlinkSync(filePath);
    });

    test('returns a base64 data URL for a text file', () => {
      const dataUrl = FileUtils.readAsDataUrl(filePath);
      expect(dataUrl).toBe(`data:text/plain;base64,${Buffer.from('Hello, world!').toString('base64')}`);
    });

    test('returns a URI-encoded data URL for SVG files', () => {
      const svgPath = '/tmp/test-read-dataurl.svg';
      fs.writeFileSync(svgPath, '<svg></svg>');
      const dataUrl = FileUtils.readAsDataUrl(svgPath);
      expect(dataUrl).toBe('data:image/svg+xml;utf8,%3Csvg%3E%3C%2Fsvg%3E');
      fs.unlinkSync(svgPath);
    });
  });

  describe('readAsJson', () => {
    const filePath = '/tmp/test-read-json.json';
    const content = {message: 'Hello, world!'};

    beforeAll(() => {
      fs.writeFileSync(filePath, JSON.stringify(content));
    });

    afterAll(() => {
      fs.unlinkSync(filePath);
    });

    test('parses and returns the JSON file content', () => {
      expect(FileUtils.readAsJson(filePath)).toEqual(content);
    });
  });

  describe('readAsString', () => {
    const filePath = '/tmp/test-read-string.txt';

    beforeAll(() => {
      fs.writeFileSync(filePath, 'Hello, world!');
    });

    afterAll(() => {
      fs.unlinkSync(filePath);
    });

    test('returns the file content as a string', () => {
      expect(FileUtils.readAsString(filePath)).toBe('Hello, world!');
    });
  });

  describe('rename', () => {
    const oldPath = '/tmp/test-rename-old.txt';
    const newPath = '/tmp/test-rename-new.txt';

    beforeEach(() => {
      fs.writeFileSync(oldPath, 'Hello, world!');
    });

    afterEach(() => {
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      if (fs.existsSync(newPath)) fs.unlinkSync(newPath);
    });

    test('renames the file', () => {
      FileUtils.rename(oldPath, newPath);
      expect(fs.existsSync(oldPath)).toBe(false);
      expect(fs.existsSync(newPath)).toBe(true);
    });
  });

  describe('write', () => {
    const filePath = '/tmp/test-write-file.txt';

    afterEach(() => {
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    });

    test('writes a string to a file', () => {
      FileUtils.write(filePath, 'Hello, world!');
      expect(fs.readFileSync(filePath, 'utf-8')).toBe('Hello, world!');
    });

    test('writes a Buffer to a file', () => {
      const buffer = Buffer.from('Hello, world!');
      FileUtils.write(filePath, buffer);
      expect(fs.readFileSync(filePath)).toEqual(buffer);
    });

    test('writes with custom permissions', () => {
      FileUtils.write(filePath, 'content', {mode: 0o644});
      expect(octalToPermissions(fs.statSync(filePath).mode)).toBe(octalToPermissions(0o644));
    });

    test('writes with specified owner and group', () => {
      FileUtils.write(filePath, 'content', {owner: {username: 'nginx', groupName: 'nginx'}});
      const stats = fs.statSync(filePath);
      expect(stats.uid).toBe(992);
      expect(stats.gid).toBe(992);
    });

    test('creates parent directories if they do not exist', () => {
      const nestedPath = '/tmp/test-write-nested/test-file.txt';
      FileUtils.write(nestedPath, 'content');
      expect(fs.existsSync(nestedPath)).toBe(true);
      fs.rmSync('/tmp/test-write-nested', {recursive: true, force: true});
    });
  });
});
