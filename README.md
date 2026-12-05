# Castlewood Gym & Fitness – Website

Static website for **Castlewood Gym & Fitness**, Salt Lake Sector IV, Kolkata.
Plain HTML, CSS and JavaScript – no build step needed.

## Structure

```
index.html        # single-page site
css/style.css     # all styles
js/script.js      # mobile menu + Swiper sliders
images/           # optimised WebP images
```

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Updating content

- **Prices / plans:** `index.html` → section `#pricing` (the paragraph and the three plan cards).
- **Opening hours & contact details:** `index.html` → footer `#contact`.
- **Gallery photos:** add a photo to `images/` as `.webp` (max ~1200px wide, under 300 KB) and copy one
  `swiper-slide` block in the `#gallery` section.
- **Convert a photo to WebP:** `cwebp -q 75 -resize 1200 0 photo.jpg -o gallery-19.webp`
  (or use [squoosh.app](https://squoosh.app)).

## Notes

- Libraries load from CDN: Font Awesome 5.15.4, Swiper 7, Google Font Nunito.
- Keep image file names simple: lowercase, no spaces or brackets.
- Always add a meaningful `alt` text to new images.
