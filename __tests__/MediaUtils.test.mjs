import path from 'node:path';
import fs from 'node:fs';
import url from 'node:url';
import {MediaUtils} from '../dist/build.mjs';
import octalToPermissions from './support/octalToPermissions.mjs';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const fixturesDir = `${__dirname}/fixtures`;
const outputsDir = `${__dirname}/outputs`;

/**
 * Builds a data URL from a fixture file.
 * @param {string} filename Fixture file name.
 * @param {string} mimeType MIME type (e.g. 'image/jpeg').
 * @returns {string} data URL string.
 */
const toDataUrl = (filename, mimeType) => {
  const buf = fs.readFileSync(path.join(fixturesDir, filename));
  return `data:${mimeType};base64,${buf.toString('base64')}`;
};

describe('MediaUtils', () => {
  // -- isDataUrl -------------------------------------------------------
  describe('isDataUrl', () => {
    test('returns true for a valid JPEG data URL', () => {
      const dataUrl = toDataUrl('photo.jpg', 'image/jpeg');
      expect(MediaUtils.isDataUrl(dataUrl)).toBe(true);
    });

    test('returns true for a minimal valid data URL', () => {
      expect(MediaUtils.isDataUrl('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAWcAAAAFElDQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=')).toBe(true);
      expect(MediaUtils.isDataUrl('data:text/plain;base64,SGVsbG8gV29ybGQh')).toBe(true);
    });

    test('returns false for a plain URL', () => {
      expect(MediaUtils.isDataUrl('http://example.com')).toBe(false);
    });

    test('returns false when base64 marker is missing', () => {
      expect(MediaUtils.isDataUrl('data:image/png;base64')).toBe(false);
    });

    test('returns false when ;base64 encoding is absent', () => {
      expect(MediaUtils.isDataUrl('data:image/png,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAWcAAAAFElDQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=')).toBe(false);
    });

    test('returns false when MIME type is missing', () => {
      expect(MediaUtils.isDataUrl('data:base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAWcAAAAFElDQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=')).toBe(false);
    });

    test('returns false for an empty string', () => {
      expect(MediaUtils.isDataUrl('')).toBe(false);
    });
  });

  // -- parseDataUrl ----------------------------------------------------
  describe('parseDataUrl', () => {
    test('parses MIME type, base64, extension, and byte size', () => {
      const dataUrl = toDataUrl('photo.jpg', 'image/jpeg');
      const result = MediaUtils.parseDataUrl(dataUrl);
      expect(result.mimeType).toBe('image/jpeg');
      expect(result.extension).toBe('jpg');
      expect(result.base64).toBeTruthy();
      expect(result.bytesize).toBeGreaterThan(0);
    });

    test('returns null for a non-data-URL string', () => {
      expect(MediaUtils.parseDataUrl('invalid-data-url')).toBeNull();
    });

    test('returns null extension for an unknown MIME type', () => {
      const unknownDataUrl = 'data:application/x-unknown;base64,SGVsbG8=';
      const result = MediaUtils.parseDataUrl(unknownDataUrl);
      expect(result).toEqual({
        mimeType: 'application/x-unknown',
        base64: 'SGVsbG8=',
        extension: null,
        bytesize: 5,
      });
    });
  });

  // -- writeImage ------------------------------------------------------
  describe('writeImage', () => {
    test('writes a JPEG from a data URL', () => {
      const filePath = path.join(outputsDir, 'writeImage-jpeg-from-dataurl.jpg');
      const dataUrl = toDataUrl('photo.jpg', 'image/jpeg');
      MediaUtils.writeImage(filePath, dataUrl);
      expect(fs.existsSync(filePath)).toBe(true);
      expect(fs.statSync(filePath).size).toBeGreaterThan(0);
    });

    test('writes a PNG from a Buffer', () => {
      const filePath = path.join(outputsDir, 'writeImage-png-from-buffer.png');
      const buffer = fs.readFileSync(path.join(fixturesDir, 'photo.png'));
      MediaUtils.writeImage(filePath, buffer);
      expect(fs.existsSync(filePath)).toBe(true);
      expect(fs.statSync(filePath).size).toBeGreaterThan(0);
    });

    test('writes an SVG from a string', () => {
      const filePath = path.join(outputsDir, 'writeImage-svg-from-string.svg');
      const svgString = fs.readFileSync(path.join(fixturesDir, 'vector.svg'), 'utf8');
      MediaUtils.writeImage(filePath, svgString);
      expect(fs.existsSync(filePath)).toBe(true);
      expect(fs.statSync(filePath).size).toBeGreaterThan(0);
    });

    test('writes with custom permissions and owner', () => {
      const filePath = path.join(outputsDir, 'writeImage-with-permissions.png');
      const buffer = fs.readFileSync(path.join(fixturesDir, 'photo.png'));
      const username = 'nginx';
      const groupName = 'nginx';
      const uid = 992;
      const gid = 992;
      const options = {mode: 0o644, owner: {username, groupName}};
      MediaUtils.writeImage(filePath, buffer, options);
      expect(fs.existsSync(filePath)).toBe(true);

      const stats = fs.statSync(filePath);
      expect(stats.size).toBeGreaterThan(0);
      expect(octalToPermissions(stats.mode)).toBe(octalToPermissions(options.mode));
      expect(stats.uid).toBe(uid);
      expect(stats.gid).toBe(gid);
    });

    test('throws TypeError when data is neither string nor Buffer', () => {
      const filePath = path.join(outputsDir, 'writeImage-error.jpg');
      expect(() => MediaUtils.writeImage(filePath, 123)).toThrow(TypeError);
    });

    test('throws TypeError for a plain string that is not a data URL', () => {
      const filePath = path.join(outputsDir, 'writeImage-error.jpg');
      expect(() => MediaUtils.writeImage(filePath, 'invalid-data-url')).toThrow(TypeError);
    });

    test('throws TypeError for a malformed data URL', () => {
      const filePath = path.join(outputsDir, 'writeImage-error.jpg');
      expect(() => MediaUtils.writeImage(filePath, 'data:image/jpeg;xxx,')).toThrow(TypeError);
    });
  });
});
