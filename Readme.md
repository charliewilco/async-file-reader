# async-file-reader

Small async helper for reading a [`File`](https://developer.mozilla.org/en-US/docs/Web/API/File) or [`Blob`](https://developer.mozilla.org/en-US/docs/Web/API/Blob) as text.

It works in modern browsers and Node runtimes that expose `Blob`. In browsers that do not support `Blob#text()`, it falls back to the [`FileReader`](https://developer.mozilla.org/en-US/docs/Web/API/FileReader) API.

## Install

```sh
npm install @charliewilco/async-file-reader
```

## Usage

```js
import asyncFileReader from "@charliewilco/async-file-reader"

const contents = await asyncFileReader(file)
```

You can also use the named export:

```js
import { asyncFileReader } from "@charliewilco/async-file-reader"

const contents = await asyncFileReader(file)
```

## Node Example

```js
import asyncFileReader from "@charliewilco/async-file-reader"

const blob = new Blob(["hello from Node"], { type: "text/plain" })
const contents = await asyncFileReader(blob)

console.log(contents)
```

## Browser Example

```js
import asyncFileReader from "@charliewilco/async-file-reader"

document.querySelector("input[type='file']").addEventListener("change", async (event) => {
  const [file] = event.target.files

  if (!file) {
    return
  }

  const contents = await asyncFileReader(file)

  console.log(contents)
})
```

## API

### `asyncFileReader(inputFile)`

Reads a `File` or `Blob` as text.

Parameters:

- `inputFile`: a browser `File`, browser `Blob`, or Node `Blob`.

Returns:

- `Promise<string>` with the file contents.

Throws:

- `TypeError` when the input is missing or is not Blob-like.
- A host-provided read error when `FileReader` fails in fallback mode.

## Development

This package is dependency-free at runtime and ships plain JavaScript plus a TypeScript declaration file from the repository root:

```txt
index.js
index.d.ts
test.js
```

Run tests with Node's built-in test runner:

```sh
npm test
```

The repository also includes a devcontainer and GitHub Actions CI for Node 20 and 22.
