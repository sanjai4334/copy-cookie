# Copy Cookie

Quickly copy and paste cookies across browser tabs during development.

Built with React, TypeScript, Vite, and CRXJS.

## Features

-   Copy cookies from the current active tab
-   Paste saved cookies into another tab
-   Lightweight and fast developer workflow
-   Chrome Manifest V3 support

## Installation

```bash
git clone https://github.com/sanjai4334/copy-cookie.git

cd copy-cookie

npm install
```

## Development

```bash
npm run dev
```

Then:

1. Open `chrome://extensions`
2. Enable **Developer Mode**
3. Click **Load unpacked**
4. Select the `dist` folder

## Build

```bash
npm run build
```

## Permissions

This extension uses:

-   `activeTab`
-   `storage`

## Notes

-   Intended for development and testing workflows
-   HttpOnly cookies cannot be accessed using `document.cookie`
