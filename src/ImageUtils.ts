import fs from 'node:fs';
import sharp from 'sharp';
import {imageSize as sizeOf} from 'image-size';
import gm from 'gm';
import FileUtils from '~/FileUtils';
import MediaUtils from '~/MediaUtils';

/**
 * Options for cropping an image.
 * @interface
 */
export interface CropOptions {
  /**
   * Left offset (x-coordinate) for the crop region in pixels.
   */
  left: number;
  /**
   * Top offset (y-coordinate) for the crop region in pixels.
   */
  top: number;
  /**
   * Width of the cropped area in pixels.
   */
  width: number;
  /**
   * Height of the cropped area in pixels.
   */
  height: number;
}

/**
 * Options for merging multiple images into a single image.
 * @interface
 */
export interface MergeImagesOptions {
  /**
   * Layout direction for merging: `'vertical'` stacks images top-to-bottom, `'horizontal'` places them side-by-side.
   */
  direction: 'vertical'|'horizontal';

  /**
   * Background color for the canvas. Can be a CSS color string (e.g., `"#ffffff"`, `"transparent"`)
   * or an RGBA object. Default is `{alpha: 1, b: 0, g: 0, r: 0}` (opaque black).
   */
  color: string|{
    r?: number;
    g?: number;
    b?: number;
    alpha?: number;
  };

  /**
   * Alignment of images along the cross axis. Default is `'start'`.
   * - `'start'`: Align to the top (vertical) or left (horizontal).
   * - `'center'`: Center-align.
   * - `'end'`: Align to the bottom (vertical) or right (horizontal).
   */
  align: 'start'|'center'|'end';

  /**
   * Spacing in pixels between each image. Default is `0`.
   */
  offset: number;

  /**
   * Margin around the entire merged result. Accepts a uniform number, a CSS-like shorthand string
   * (e.g., `"10 20 10 20"`), or a `Dimensions` object.
   */
  margin: number|string|Dimensions;
}

/**
 * Options for resizing an image.
 * @interface
 */
export interface ResizeOptions {
  /**
   * Target width in pixels.
   */
  width?: number;
  /**
   * Target height in pixels.
   */
  height?: number;
  /**
   * Output path for the resized image. If not provided, the original file will be overwritten.
   */
  output?: string;
  /**
   * If `true`, resizes to fit within the specified dimensions while maintaining the aspect ratio.
   * If `false` (default), the image is cropped to cover the specified dimensions.
   */
  contain?: boolean;
}

/**
 * Represents image data including pixel buffer, dimensions, and position for compositing.
 * @interface
 */
export interface ImageData {
  /**
   * The raw image data buffer.
   */
  buffer: Buffer;

  /**
   * The height of the image in pixels.
   */
  height: number;

  /**
   * The horizontal offset applied to this image's position.
   */
  offsetX: number;

  /**
   * The vertical offset applied to this image's position.
   */
  offsetY: number;

  /**
   * The width of the image in pixels.
   */
  width: number;

  /**
   * The computed x-coordinate for compositing.
   */
  x: number;

  /**
   * The computed y-coordinate for compositing.
   */
  y: number;
}

/**
 * Represents spacing dimensions with top, right, bottom, and left values (similar to CSS box model).
 * @interface
 */
export interface Dimensions {
  /**
   * Top spacing in pixels.
   */
  top: number;
  /**
   * Right spacing in pixels.
   */
  right: number;
  /**
   * Bottom spacing in pixels.
   */
  bottom: number;
  /**
   * Left spacing in pixels.
   */
  left: number;
}

/**
 * Options for converting between image formats using ImageMagick.
 * @interface
 */
export interface ConvertImageFormatOptions {
  /**
   * The BMP format version to use for BMP output. Default is `'bmp3'`.
   */
  bmpVersion?: 'bmp2'|'bmp3'|'bmp4';
  /**
   * If `true`, uses TrueColor color type for BMP conversion. Default is `true`.
   */
  trueColor?: boolean;
  /**
   * Border margin around the image in pixels.
   */
  margin?: number;
  /**
   * Background/border color for margin (e.g., `"#ffffff"`, `"white"`, `"transparent"`). Default is `'white'`.
   */
  background?: string;
}

/**
 * Extends the GraphicsMagick `ImageInfo` interface with optional scene (frame) information for animated images.
 * @interface
 */
export interface ImageMagickInfo extends gm.ImageInfo {
  /**
   * An array of scene identifiers, typically present for animated GIFs. Each element represents one frame.
   */
  Scene?: string[];
}

/**
 * Utility class for image manipulation operations including cropping, resizing, merging,
 * format conversion, and GIF frame extraction.
 * @hideconstructor
 */
export default class {
  /**
   * ImageMagick subclass instance for operations requiring ImageMagick.
   * @private
   */
  private static imageMagick: gm.SubClass = gm.subClass({imageMagick: true});

  /**
   * Crops a rectangular region from an image using Sharp.
   * Negative left/top values are clamped to 0.
   * @example
   * import {ImageUtils} from 'nodejs-shared';
   *
   * // Crop a 200x200 region starting at coordinates (100, 50).
   * await ImageUtils.cropImage('/path/to/photo.jpg', '/path/to/cropped.jpg', {left: 100, top: 50, width: 200, height: 200});
   * @param {string} inputPath Path to the input image file.
   * @param {string} outputPath Path to save the cropped image.
   * @param {CropOptions} options Cropping region options.
   * @return {Promise<void>}
   */
  public static async cropImage(inputPath: string, outputPath: string, options: CropOptions): Promise<void> {
    const {left, top, width, height} = options;

    // Clamp negative offsets to zero to prevent Sharp errors.
    const safeLeft = Math.max(0, left);
    const safeTop = Math.max(0, top);
    await sharp(inputPath)
      .extract({left: safeLeft, top: safeTop, width, height})
      .toFile(outputPath);
  }

  /**
   * Merges multiple images into a single image, arranged vertically or horizontally.
   * @example
   * import {ImageUtils} from 'nodejs-shared';
   *
   * // Stack images vertically with 10px spacing.
   * await ImageUtils.mergeImages(
   *   ['/path/to/header.png', '/path/to/body.png', '/path/to/footer.png'],
   *   '/path/to/merged.png',
   *   {direction: 'vertical', offset: 10}
   * );
   *
   * // Place images side by side with center alignment.
   * await ImageUtils.mergeImages(
   *   ['/path/to/left.png', '/path/to/right.png'],
   *   '/path/to/combined.png',
   *   {direction: 'horizontal', align: 'center'}
   * );
   * @param {string[]} inputPaths An array of paths to the input image files.
   * @param {string} outputPath The path to save the merged image.
   * @param {Partial<MergeImagesOptions>} options Optional settings for merging images.
   * @return {Promise<void>}
   * @throws {TypeError} If `inputPaths` is not a non-empty array.
   */
  public static async mergeImages(inputPaths: string[], outputPath: string, options: Partial<MergeImagesOptions> = {}): Promise<void> {
    if (!Array.isArray(inputPaths) || inputPaths.length < 1)
      throw new TypeError('`inputPaths` must be a non-empty array');
    const {
      direction = 'vertical',
      color = {alpha: 1, b: 0, g: 0, r: 0},
      align = 'start',
      offset = 0,
      margin = 0,
    } = options;

    /**
     * Calculates the pixel offset needed to align an image within the total available space.
     */
    const calculateAlignmentOffset = (totalSize: number, imageSize: number, alignment: 'start'|'center'|'end'): number => {
      if (alignment === 'center')
        return (totalSize - imageSize) / 2;
      if (alignment === 'end')
        return totalSize - imageSize;
      return 0;
    };

    /**
     * Parses a margin value (number, CSS shorthand string, or Dimensions object) into a Dimensions object.
     */
    const parseMargin = (marginValue: number|string|Dimensions): Dimensions => {
      if (typeof marginValue === 'number')
        return {top: marginValue, right: marginValue, bottom: marginValue, left: marginValue};
      if (typeof marginValue === 'string') {
        const [top, right = top, bottom = top, left = right] = marginValue.split(' ');
        return {
          top: parseInt(top, 10),
          right: parseInt(right, 10),
          bottom: parseInt(bottom, 10),
          left: parseInt(left, 10),
        };
      }
      return {
        ...marginValue,
        top: marginValue.top ?? 0,
        right: marginValue.right ?? 0,
        bottom: marginValue.bottom ?? 0,
        left: marginValue.left ?? 0,
      };
    };

    // Read all input images and extract their metadata (dimensions).
    const imageDataList = await Promise.all(
      inputPaths.map(async (inputPath: string): Promise<ImageData> => {
        const meta = await sharp(inputPath).metadata();
        if (!meta.width || !meta.height)
          throw new Error(`Invalid image metadata for ${inputPath}`);
        return {
          buffer: fs.readFileSync(inputPath),
          width: meta.width,
          height: meta.height,
          x: 0,
          y: 0,
          offsetX: 0,
          offsetY: 0,
        };
      })
    );

    // Calculate cumulative positions for each image based on the layout direction.
    let totalX = 0;
    let totalY = 0;
    const positionedImageList = imageDataList.reduce((acc: ImageData[], data) => {
      const {width, height, offsetX, offsetY} = data;
      acc.push({...data, x: totalX + offsetX, y: totalY + offsetY});
      totalX += width + offsetX;
      totalY += height + offsetY;
      return acc;
    }, []);

    // Parse margin and compute the canvas dimensions.
    const {top, right, bottom, left} = parseMargin(margin);
    const marginVertical = top + bottom;
    const marginHorizontal = left + right;
    const isVertical = direction === 'vertical';

    // For vertical layout: width = max image width, height = sum of all heights + spacing.
    // For horizontal layout: width = sum of all widths + spacing, height = max image height.
    const totalWidth = isVertical
      ? Math.max(...positionedImageList.map(({width, offsetX}) => width + offsetX))
      : positionedImageList.reduce((total, {width, offsetX}, index) => total + width + offsetX + (index > 0 ? offset : 0), 0);
    const totalHeight = isVertical
      ? positionedImageList.reduce((total, {height, offsetY}, index) => total + height + offsetY + (index > 0 ? offset : 0), 0)
      : Math.max(...positionedImageList.map(({height, offsetY}) => height + offsetY));

    // Create the base canvas with the calculated dimensions.
    const imageBase = sharp({
      create: {
        background: color,
        channels: 4,
        width: totalWidth + marginHorizontal,
        height: totalHeight + marginVertical,
      },
    });

    // Build the composite overlay list with computed positions for each image.
    const compositeData = positionedImageList.map((imageData, index) => {
      const {buffer, x, y, offsetX, offsetY, width, height} = imageData;
      const px = isVertical
        ? calculateAlignmentOffset(totalWidth, width, align) + offsetX
        : x + index * offset;
      const py = isVertical
        ? y + index * offset
        : calculateAlignmentOffset(totalHeight, height, align) + offsetY;
      return {
        input: buffer,
        left: Math.floor(px + left),
        top: Math.floor(py + top),
      };
    });
    imageBase.composite(compositeData);
    await imageBase.toFile(outputPath);
  }

  /**
   * Resizes an image using Sharp. Can overwrite the original or write to a new file.
   * @example
   * import {ImageUtils} from 'nodejs-shared';
   *
   * // Resize to 300px wide (height auto-calculated), overwriting the original.
   * await ImageUtils.resizeImage('/path/to/photo.jpg', {width: 300});
   *
   * // Resize to fit within 800x600, saving to a new file.
   * await ImageUtils.resizeImage('/path/to/photo.jpg', {
   *   output: '/path/to/thumbnail.jpg',
   *   width: 800,
   *   height: 600,
   *   contain: true,
   * });
   * @param {string} inputPath Path to the input image file.
   * @param {ResizeOptions} options Resizing options.
   * @return {Promise<void>}
   */
  public static async resizeImage(inputPath: string, options: ResizeOptions = {}): Promise<void> {
    const {width, height, output, contain = false} = options;
    const fit = contain ? 'contain' : 'cover';
    const buffer = await sharp(inputPath).resize({width, height, fit}).toBuffer();
    const outputFilePath = output || inputPath;
    await sharp(buffer).toFile(outputFilePath);

    // Clear Sharp's internal cache to prevent stale data in subsequent operations on the same file.
    sharp.cache(false);
  }

  /**
   * Returns the number of frames in a GIF image using ImageMagick.
   * Non-GIF images and single-frame GIFs return `1`.
   * @example
   * import {ImageUtils} from 'nodejs-shared';
   *
   * const frameCount = await ImageUtils.getGifFrameCount('/path/to/animation.gif');
   * // 24
   * @param {string} imageInput File path or data URL of the GIF image.
   * @return {Promise<number|null>} The number of frames, or `null` if an error occurred.
   * @throws {Error} If the input is a file path and the file does not exist.
   */
  public static async getGifFrameCount(imageInput: string): Promise<number|null> {
    const isInputPath = FileUtils.isPath(imageInput);
    if (isInputPath && !FileUtils.exists(imageInput))
      throw new Error(`Input file ${imageInput} not found`);
    return new Promise<number|null>((resolve, reject) => {
      // If the input is a data URL, write it to a temporary file first.
      let inputFilePath = imageInput;
      if (!isInputPath) {
        const dataUrlParts = MediaUtils.parseDataUrl(imageInput);
        inputFilePath = FileUtils.getTmpPath(dataUrlParts?.extension || 'tmp');
        MediaUtils.writeImage(inputFilePath, imageInput);
      }
      this.imageMagick(inputFilePath).identify((err: Error|null, data: ImageMagickInfo) => {
        if (err)
          return reject(err);
        const format = (data.format || '').toLowerCase();
        if (format === 'gif' && Array.isArray(data?.Scene))
          resolve(data.Scene.length);
        else
          resolve(1);
      });
    });
  }

  /**
   * Extracts and saves the first frame of an animated GIF using ImageMagick.
   * @example
   * import {ImageUtils} from 'nodejs-shared';
   *
   * // Extract the first frame, overwriting the original file.
   * await ImageUtils.extractFirstGifFrame('/path/to/animation.gif');
   *
   * // Extract the first frame and save to a separate file.
   * await ImageUtils.extractFirstGifFrame('/path/to/animation.gif', '/path/to/first-frame.gif');
   * @param {string} imageInput File path or data URL of the animated GIF.
   * @param {string} outputPath Output path for the first frame. If omitted and the input is a file path, the original file is overwritten. Required when the input is a data URL.
   * @return {Promise<void>}
   * @throws {Error} If the input file is not found, or if the input is a data URL and no output path is provided.
   */
  public static async extractFirstGifFrame(imageInput: string, outputPath?: string): Promise<void> {
    const isInputPath = FileUtils.isPath(imageInput);
    if (isInputPath && !FileUtils.exists(imageInput))
      throw new Error(`Input file ${imageInput} not found`);
    else if (!isInputPath && !outputPath)
      throw new Error('If the input is a data URL, an output path is required');
    return new Promise<void>((resolve, reject) => {
      const finalOutputPath = outputPath || imageInput;

      // If the input is a data URL, write it to a temporary file first.
      let inputFilePath = imageInput;
      if (!isInputPath) {
        const dataUrlParts = MediaUtils.parseDataUrl(imageInput);
        inputFilePath = FileUtils.getTmpPath(dataUrlParts?.extension || 'tmp');
        MediaUtils.writeImage(inputFilePath, imageInput);
      }

      // The `[0]` suffix tells ImageMagick to select only the first frame.
      this.imageMagick(`${inputFilePath}[0]`).write(finalOutputPath, (err: Error|null) => {
        if (err)
          return reject(err);
        resolve();
      });
    });
  }

  /**
   * Returns the width and height of an image file.
   * @example
   * import {ImageUtils} from 'nodejs-shared';
   *
   * const dimensions = ImageUtils.getImageDimensions('/path/to/photo.jpg');
   * // {width: 1920, height: 1080}
   *
   * const invalid = ImageUtils.getImageDimensions('/path/to/corrupted.bin');
   * // null
   * @param {string} filePath Path to the image file.
   * @return {{width: number, height: number}|null} Image dimensions, or `null` if the file is not a valid image.
   */
  public static getImageDimensions(filePath: string): {width: number; height: number}|null {
    try {
      const {width, height} = sizeOf(fs.readFileSync(filePath));
      return width && height ? {width, height} : null;
    } catch {
      return null;
    }
  }

  /**
   * Converts an image to a different format using ImageMagick and returns the result as a data URL.
   * Supports file paths and data URLs as input.
   * @example
   * import {ImageUtils} from 'nodejs-shared';
   *
   * // Convert JPEG to PNG.
   * const dataUrl = await ImageUtils.convertImageFormat('/path/to/photo.jpg', '/path/to/photo.png');
   *
   * // Convert to BMP with a 5px white border.
   * const bmpDataUrl = await ImageUtils.convertImageFormat('/path/to/image.png', '/path/to/image.bmp', {margin: 5, background: 'white'});
   * @param {string} imageInput File path or data URL of the input image.
   * @param {string} outputPath Output path for the converted image. If omitted, a temporary file is used.
   * @param {ConvertImageFormatOptions} options Conversion options.
   * @return {Promise<string>} Data URL of the converted image.
   * @throws {Error} If the input file is not found or an error occurs during conversion.
   */
  public static async convertImageFormat(imageInput: string, outputPath?: string, options: ConvertImageFormatOptions = {}): Promise<string> {
    const {
      bmpVersion = 'bmp3',
      trueColor = true,
      margin,
      background = 'white',
    } = options;
    const isInputPath = FileUtils.isPath(imageInput);
    if (isInputPath && !FileUtils.exists(imageInput))
      throw new Error(`Input file ${imageInput} not found`);
    return new Promise<string>((resolve, reject) => {
      // If the input is a data URL, write it to a temporary file first.
      let inputFilePath = imageInput;
      if (!isInputPath) {
        const dataUrlParts = MediaUtils.parseDataUrl(imageInput);
        inputFilePath = FileUtils.getTmpPath(dataUrlParts?.extension || 'tmp');
        MediaUtils.writeImage(inputFilePath, imageInput);
      }
      const inputExt = (FileUtils.getExtension(inputFilePath) || '').toLowerCase();

      // For GIF inputs, use only the first frame to avoid multi-frame output.
      const firstFramePath = inputExt === 'gif' ? `${inputFilePath}[0]` : inputFilePath;
      const tmpOutputPath = outputPath || FileUtils.getTmpPath(inputExt);
      const outputExt = (FileUtils.getExtension(tmpOutputPath) || '').toLowerCase();

      // BMP output requires a version prefix (e.g., "bmp3:") for ImageMagick.
      const bmpVersionPrefix = outputExt === 'bmp' ? `${bmpVersion}:` : '';
      const image = this.imageMagick(firstFramePath);
      if (outputExt === 'bmp' && trueColor)
        image.type('TrueColor');
      if (margin) {
        image.border(margin, margin);
        image.borderColor(background);
      }
      image.write(`${bmpVersionPrefix}${tmpOutputPath}`, (err: Error|null) => {
        if (err)
          return reject(err);
        resolve(FileUtils.readAsDataUrl(tmpOutputPath));
      });
    });
  }
}
