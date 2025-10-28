# se-dom-to-svg

A simple wrapper for `dom-to-svg` to provide compatibility for legacy projects running on Node.js v8.

## Purpose

The official `dom-to-svg` library requires Node.js v10 or higher. This wrapper package is intended for use in older projects that are still running on Node.js v8.

This library bundles and re-exports all modules from `dom-to-svg`, allowing it to be installed and used in environments that do not meet the original package's Node.js engine requirement.

## Installation

```
npm install se-dom-to-svg
```

## Usage

You can use this library as a drop-in replacement for `dom-to-svg`. All its functions and modules are exported directly.

**Before:**

```
import { toSvg } from 'dom-to-svg';
```

**After:**

```
import { toSvg } from 'se-dom-to-svg';

// --- Example ---
// const node = document.getElementById('my-node');
// const svg = toSvg(node);
// console.log(svg);
```

For all available functions and usage options, please refer to the [**official dom-to-svg documentation**](https://github.com/felixfbecker/dom-to-svg).
