/**
 * Read a File or Blob as UTF-8 text.
 *
 * Uses Blob#text() in modern Node and browser runtimes, and falls back to
 * FileReader for older browser environments.
 *
 * @param inputFile - The File or Blob to read.
 * @returns The text contents of the input.
 */
export default function asyncFileReader(inputFile: Blob): Promise<string>;
export { asyncFileReader };
