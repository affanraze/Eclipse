# Social Media Preview Setup Guide

## ✓ What's Been Added

1. **Preview Image (SVG)** - `public/preview.svg`
   - Elegant design with site name and decorative watch icon
   - 1200x630px dimensions (optimal for social media)

2. **Conversion Script** - `convert-preview.js`
   - Converts SVG to PNG format for better compatibility

3. **Meta Tags** - Added to `index.html`
   - Open Graph tags for Facebook, WhatsApp, LinkedIn
   - Twitter Card tags for Twitter sharing
   - Proper heading and description (no "goth" in titles)

## 🚀 Quick Setup

### Option 1: Use SVG Preview (Quickest)
The SVG preview is already ready to use. It will work on most platforms.

### Option 2: Generate PNG Preview (Recommended)
For best compatibility with all social media platforms:

```bash
npm install sharp
node convert-preview.js
```

This creates `public/preview.png` (optimized for WhatsApp & all social media)

## 🔧 For Production Deployment

When deploying to your domain, update `index.html` meta tags:

```html
<!-- Change these lines: -->
<meta property="og:image" content="/preview.png" />
<meta name="twitter:image" content="/preview.png" />

<!-- To (example with your actual domain): -->
<meta property="og:image" content="https://yourdomain.com/preview.png" />
<meta name="twitter:image" content="/preview.png" />
```

## ✨ Test Your Preview

- **WhatsApp**: Share your link in WhatsApp and see the preview
- **Facebook**: Use [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- **Twitter**: Use [Twitter Card Validator](https://cards-dev.twitter.com/validator)

## 📱 File Sizes

- `preview.svg`: ~2KB (vector, scales perfectly)
- `preview.png`: ~50-80KB (raster, guaranteed compatibility)
