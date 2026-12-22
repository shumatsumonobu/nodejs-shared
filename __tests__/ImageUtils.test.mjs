import path from 'node:path';
import fs from 'node:fs';
import url from 'node:url';
import {imageSize} from 'image-size';
import {ImageUtils} from '../dist/build.mjs';

// image-size 2 no longer accepts a file path, so read the file and pass the buffer.
const sizeOf = filePath => imageSize(fs.readFileSync(filePath));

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

describe('ImageUtils', () => {
  // -- cropImage -------------------------------------------------------
  describe('cropImage', () => {
    test('crops the specified region from the image', async () => {
      const inputPath = path.join(fixturesDir, 'photo.jpg');
      const outputPath = path.join(outputsDir, 'cropImage-region.jpg');
      const options = {left: 108, top: 0, width: 299, height: 312};
      await ImageUtils.cropImage(inputPath, outputPath, options);
      const {width, height} = sizeOf(outputPath);
      expect(width).toBe(options.width);
      expect(height).toBe(options.height);
    });

    test('treats negative offsets as 0', async () => {
      const inputPath = path.join(fixturesDir, 'photo.jpg');
      const outputPath = path.join(outputsDir, 'cropImage-negative-offsets.jpg');
      const options = {left: -10, top: -20, width: 540, height: 500};
      await ImageUtils.cropImage(inputPath, outputPath, options);
      const {width, height} = sizeOf(outputPath);
      expect(width).toBe(options.width);
      expect(height).toBe(options.height);
    });
  });

  // -- mergeImages -----------------------------------------------------
  describe('mergeImages', () => {
    /**
     * Calculates the expected dimensions of merged images.
     */
    const calculateExpectedDimensions = (inputPaths, options = {}) => {
      let expectedWidth = 0;
      let expectedHeight = 0;
      const isHorizontal = options.direction === 'horizontal';
      for (const inputPath of inputPaths) {
        const {width, height} = sizeOf(inputPath);
        if (isHorizontal) {
          expectedWidth += width;
          expectedHeight = Math.max(expectedHeight, height);
        } else {
          expectedWidth = Math.max(expectedWidth, width);
          expectedHeight += height;
        }
      }
      if (options.margin) {
        const margins = typeof options.margin === 'string'
          ? options.margin.split(' ').map(Number)
          : [options.margin.top, options.margin.right, options.margin.bottom, options.margin.left];
        const [top = 0, right = top, bottom = top, left = right] = margins;
        if (isHorizontal) {
          expectedWidth += left + right + ((inputPaths.length - 1) * (options.offset || 0));
          expectedHeight += top + bottom;
        } else {
          expectedWidth += left + right;
          expectedHeight += top + bottom;
        }
      }
      return {width: expectedWidth, height: expectedHeight};
    };

    const inputPaths = [
      path.join(fixturesDir, 'photo.jpg'),
      path.join(fixturesDir, 'photo.jpg'),
    ];

    test('merges images vertically by default', async () => {
      const outputPath = path.join(outputsDir, 'mergeImages-vertical.jpg');
      await ImageUtils.mergeImages(inputPaths, outputPath);
      const {width, height} = sizeOf(outputPath);
      const expected = calculateExpectedDimensions(inputPaths);
      expect(width).toBe(expected.width);
      expect(height).toBe(expected.height);
    });

    test('merges images horizontally with custom options', async () => {
      const outputPath = path.join(outputsDir, 'mergeImages-horizontal-custom.jpg');
      const options = {
        direction: 'horizontal',
        color: 'red',
        align: 'center',
        offset: 10,
        margin: '20 30',
      };
      await ImageUtils.mergeImages(inputPaths, outputPath, options);
      const {width, height} = sizeOf(outputPath);
      const expected = calculateExpectedDimensions(inputPaths, options);
      expect(width).toBe(expected.width);
      expect(height).toBe(expected.height);
    });

    test('throws TypeError for an empty array', async () => {
      const outputPath = path.join(outputsDir, 'mergeImages-empty-error.jpg');
      await expect(ImageUtils.mergeImages([], outputPath)).rejects.toThrow(TypeError);
    });

    test('merges images vertically with object margin', async () => {
      const outputPath = path.join(outputsDir, 'mergeImages-vertical-object-margin.jpg');
      const options = {
        margin: {top: 5, right: 10, bottom: 15, left: 20},
      };
      await ImageUtils.mergeImages(inputPaths, outputPath, options);
      const {width, height} = sizeOf(outputPath);
      const expected = calculateExpectedDimensions(inputPaths, options);
      expect(width).toBe(expected.width);
      expect(height).toBe(expected.height);
    });
  });

  // -- resizeImage -----------------------------------------------------
  describe('resizeImage', () => {
    /**
     * Calculates expected dimensions after resizing.
     */
    const calculateExpectedDimensions = (inputDimensions, options) => {
      if (options.width && options.height && options.contain)
        return {width: options.width, height: options.height};
      if (options.width) {
        const height = Math.round(inputDimensions.height * options.width / inputDimensions.width);
        return {width: options.width, height};
      }
      if (options.height) {
        const width = Math.round(inputDimensions.width * options.height / inputDimensions.height);
        return {width, height: options.height};
      }
      return inputDimensions;
    };

    let inputPath;
    let inputDimensions;

    beforeEach(() => {
      inputPath = path.join(fixturesDir, 'photo.jpg');
      inputDimensions = sizeOf(inputPath);
    });

    test('resizes to the specified width, preserving aspect ratio', async () => {
      const options = {width: 200, output: path.join(outputsDir, 'resizeImage-by-width.jpg')};
      const expected = calculateExpectedDimensions(inputDimensions, options);
      await ImageUtils.resizeImage(inputPath, options);
      const result = sizeOf(options.output);
      expect(result.width).toBe(expected.width);
      expect(result.height).toBe(expected.height);
    });

    test('resizes to the specified height, preserving aspect ratio', async () => {
      const options = {height: 200, output: path.join(outputsDir, 'resizeImage-by-height.jpg')};
      const expected = calculateExpectedDimensions(inputDimensions, options);
      await ImageUtils.resizeImage(inputPath, options);
      const result = sizeOf(options.output);
      expect(result.width).toBe(expected.width);
      expect(result.height).toBe(expected.height);
    });

    test('overwrites the original file when output is omitted', async () => {
      const tmpPath = path.join(outputsDir, 'resizeImage-overwrite.jpg');
      fs.copyFileSync(inputPath, tmpPath);
      const original = sizeOf(tmpPath);
      await ImageUtils.resizeImage(tmpPath, {width: 200});
      const result = sizeOf(tmpPath);
      expect(result.width).toBe(200);
      expect(result.width).not.toBe(original.width);
    });

    test('resizes to fit within the given dimensions when contain is true', async () => {
      const options = {
        width: 200,
        height: 150,
        contain: true,
        output: path.join(outputsDir, 'resizeImage-contain.jpg'),
      };
      const expected = calculateExpectedDimensions(inputDimensions, options);
      await ImageUtils.resizeImage(inputPath, options);
      const result = sizeOf(options.output);
      expect(result.width).toBe(expected.width);
      expect(result.height).toBe(expected.height);
    });
  });

  // -- getGifFrameCount ------------------------------------------------
  describe('getGifFrameCount', () => {
    test('returns the frame count for a multi-frame GIF', async () => {
      const gifPath = path.join(fixturesDir, 'animation.gif');
      const frameCount = await ImageUtils.getGifFrameCount(gifPath);
      expect(frameCount).toBe(35);
    });

    test('returns 1 for a non-GIF image', async () => {
      const jpgPath = path.join(fixturesDir, 'photo.jpg');
      const frameCount = await ImageUtils.getGifFrameCount(jpgPath);
      expect(frameCount).toBe(1);
    });

    test('accepts a data URL as input', async () => {
      const dataUrl = toDataUrl('animation.gif', 'image/gif');
      const frameCount = await ImageUtils.getGifFrameCount(dataUrl);
      expect(frameCount).toBe(35);
    });

    test('throws for a nonexistent file', async () => {
      await expect(ImageUtils.getGifFrameCount('nonexistent.gif')).rejects.toThrow();
    });
  });

  // -- extractFirstGifFrame -------------------------------------------
  describe('extractFirstGifFrame', () => {
    test('extracts the first frame and writes it to a file', async () => {
      const inputPath = path.join(fixturesDir, 'animation.gif');
      const outputPath = path.join(outputsDir, 'extractFirstGifFrame-from-file.jpg');
      await ImageUtils.extractFirstGifFrame(inputPath, outputPath);
      expect(fs.existsSync(outputPath)).toBe(true);
    });

    test('accepts a data URL as input', async () => {
      const dataUrl = toDataUrl('animation.gif', 'image/gif');
      const outputPath = path.join(outputsDir, 'extractFirstGifFrame-from-dataurl.jpg');
      await ImageUtils.extractFirstGifFrame(dataUrl, outputPath);
      expect(fs.existsSync(outputPath)).toBe(true);
    });

    test('throws for a nonexistent file', async () => {
      await expect(ImageUtils.extractFirstGifFrame('nonexistent.gif')).rejects.toThrow();
    });
  });

  // -- getImageDimensions ----------------------------------------------
  describe('getImageDimensions', () => {
    test('returns width and height of the image', () => {
      const inputPath = path.join(fixturesDir, 'photo.jpg');
      const dimensions = ImageUtils.getImageDimensions(inputPath);
      expect(dimensions).toEqual({width: 800, height: 534});
    });

    test('returns null for a non-image file', () => {
      const inputPath = path.join(fixturesDir, 'placeholder.txt');
      expect(ImageUtils.getImageDimensions(inputPath)).toBeNull();
    });
  });

  // -- convertImageFormat ----------------------------------------------
  describe('convertImageFormat', () => {
    test('converts to another format and returns a data URL', async () => {
      const inputPath = path.join(fixturesDir, 'photo.jpg');
      const outputPath = path.join(outputsDir, 'convertImageFormat-default.png');
      const dataUrl = await ImageUtils.convertImageFormat(inputPath, outputPath);
      expect(dataUrl).toMatch(/^data:image\/png;base64,[a-zA-Z0-9+/=]+$/);
    });

    test('applies margin and background options', async () => {
      const inputPath = path.join(fixturesDir, 'photo.jpg');
      const outputPath = path.join(outputsDir, 'convertImageFormat-with-margin.png');
      const options = {margin: 10, background: 'black'};
      const dataUrl = await ImageUtils.convertImageFormat(inputPath, outputPath, options);
      expect(dataUrl).toMatch(/^data:image\/png;base64,[a-zA-Z0-9+/=]+$/);
    });

    test('handles GIF input correctly', async () => {
      const inputPath = path.join(fixturesDir, 'animation.gif');
      const outputPath = path.join(outputsDir, 'convertImageFormat-from-gif.png');
      const dataUrl = await ImageUtils.convertImageFormat(inputPath, outputPath);
      expect(dataUrl).toMatch(/^data:image\/png;base64,[a-zA-Z0-9+/=]+$/);
    });

    test('accepts a data URL as input', async () => {
      const dataUrl = toDataUrl('photo.jpg', 'image/jpeg');
      const outputPath = path.join(outputsDir, 'convertImageFormat-from-dataurl.png');
      const result = await ImageUtils.convertImageFormat(dataUrl, outputPath);
      expect(result).toMatch(/^data:image\/png;base64,[a-zA-Z0-9+/=]+$/);
    });

    test('uses a temporary file when outputPath is omitted', async () => {
      const inputPath = path.join(fixturesDir, 'photo.jpg');
      const dataUrl = await ImageUtils.convertImageFormat(inputPath);
      expect(dataUrl).toMatch(/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/);
    });

    test('throws for a nonexistent file', async () => {
      await expect(ImageUtils.convertImageFormat('nonexistent.jpg')).rejects.toThrow();
    });
  });
});
