# Part 4: Testing Documentation

This document outlines the validation process to ensure the website is production-ready.

## 1. Manual Testing Checklist

| Feature | Action | Expected Result | Pass/Fail |
|---------|--------|-----------------|-----------|
| **Navigation** | Click "About" link in Header | Smoothly scrolls to About section | [ ] |
| **Sticky Header** | Scroll down > 50px | Header background becomes white/solid | [ ] |
| **Carousel** | Wait 5 seconds | Image changes automatically | [ ] |
| **CTA Buttons** | Click "Book Now" | Button animates (scale) on click | [ ] |
| **Mobile Menu** | Click Hamburger Icon | Menu drops down smoothly | [ ] |
| **Food Cards** | Hover over card | Image zooms in, shadow increases | [ ] |
| **Contact Form** | Fill inputs & click Send | Inputs accept text, button is clickable | [ ] |
| **Social Links** | Click Facebook/Instagram | Opens link in *new tab* | [ ] |

## 2. Responsiveness Testing Steps
Test on the following device breakpoints using Chrome DevTools (`F12` -> Toggle Device Toolbar).

1.  **Mobile (iPhone SE - 375px)**
    - Check text readability (font size should not be too small).
    - Ensure Hamburger menu works.
    - Verify padding (content shouldn't touch screen edges).
    
2.  **Tablet (iPad Air - 820px)**
    - Check grid layouts (Food Categories should be 2 or 3 columns).
    - Ensure touch targets are large enough.

3.  **Laptop/Desktop (1366px+)**
    - Check full-width Hero image quality.
    - Ensure navigation bar spacing is balanced.

## 3. Performance Testing (Lighthouse)
1.  Open Chrome DevTools (`F12`).
2.  Go to the **Lighthouse** tab.
3.  Select "Desktop" mode.
4.  Click **"Analyze page load"**.
5.  **Targets:**
    - Performance: > 90
    - Accessibility: > 90
    - SEO: 100

## 4. Cross-Browser Testing
Open the deployed URL in:
- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari (if available)

*Verify that animations (Framer Motion) and blur effects (backdrop-filter) work consistently.*
