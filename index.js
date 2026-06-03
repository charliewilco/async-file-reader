/**
 * Create a DOM-style error when the host supports it, while staying usable in
 * older Node runtimes that may not expose DOMException.
 *
 * @param {string} message
 * @returns {DOMException | Error}
 */
function createError(message) {
  if (typeof DOMException === 'function') {
    return new DOMException(message);
  }

  return new Error(message);
}

/**
 * Read a Blob/File with the browser FileReader API.
 *
 * @param {Blob} inputFile
 * @returns {Promise<string>}
 */
function readWithFileReader(inputFile) {
  if (typeof FileReader !== 'function') {
    throw new TypeError('Expected a Blob or File with a text() method.');
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => {
      if (typeof reader.abort === 'function') {
        reader.abort();
      }

      reject(reader.error || createError('Problem parsing input file.'));
    };

    reader.onload = () => {
      resolve(reader.result);
    };

    reader.readAsText(inputFile);
  });
}

/**
 * Read a File or Blob as UTF-8 text.
 *
 * This uses Blob#text() in modern Node and browser runtimes, and falls back to
 * FileReader for older browser environments. The input must be a Blob-like
 * object, such as a browser File, a browser Blob, or Node's global Blob.
 *
 * @param {Blob} inputFile - The File or Blob to read.
 * @returns {Promise<string>} The text contents of the input.
 * @throws {TypeError} When inputFile is not a Blob-like object.
 */
export function asyncFileReader(inputFile) {
  if (!inputFile || typeof inputFile !== 'object') {
    throw new TypeError('Expected a Blob or File.');
  }

  if (typeof inputFile.text === 'function') {
    return inputFile.text();
  }

  return readWithFileReader(inputFile);
}

export default asyncFileReader;
