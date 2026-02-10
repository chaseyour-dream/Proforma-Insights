# Navbar Logo Text Visibility Fix

## Issue
The "Proforma Insights" logo text was hidden on mobile devices due to `display: none` in the responsive media query.

## Solution
Updated the CSS to keep the logo text visible on all screen sizes with appropriate font scaling:

### Desktop (default)
- `.logo-main`: 30px
- `.logo-sub`: 16px

### Tablet (max-width: 768px)
- `.logo-main`: 20px
- `.logo-sub`: 11px

### Mobile (max-width: 992px)
- `.logo-main`: 18px
- `.logo-sub`: 10px

### Small Mobile (max-width: 480px)
- `.logo-main`: 16px
- `.logo-sub`: 9px

## Changes Made
1. Changed `.logo-text { display: none; }` to `.logo-text { display: flex; }` in the 992px media query
2. Added font size adjustments for `.logo-main` and `.logo-sub` in 992px media query
3. Added logo text sizing in 768px media query for tablets
4. Added logo text sizing in 480px media query for very small screens

## Files Modified
- `Our-Website/src/App.css`

## Result
The "Proforma Insights" logo text now displays properly on all screen sizes with responsive font scaling that fits well with the logo image and hamburger menu.
