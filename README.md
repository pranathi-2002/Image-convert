# Image Converter

A modern React.js application for converting images between JPEG, PNG, and WebP formats. All processing is done in the browser using the Canvas API.

## Features

- 🖼️ **Image Upload**: Drag & drop or browse to upload images
- 🔄 **Format Conversion**: Convert between JPEG, PNG, and WebP
- 👁️ **Live Preview**: See original and converted images side-by-side
- ⚙️ **Quality Control**: Adjust quality for JPEG and WebP formats
- 📥 **Download**: Download converted images instantly
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean interface built with TailwindCSS

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies Used

- React 18
- Vite
- TailwindCSS
- Canvas API (for image processing)

## Browser Support

Works in all modern browsers that support:
- Canvas API
- FileReader API
- ES6+ JavaScript

