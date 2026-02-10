# Social Media Icons Update

## ✅ Updated to Authentic Brand Logos

All social media icons have been replaced with authentic brand logo images instead of generic lucide-react icons.

---

## Changes Made

### 1. Header/Navbar Component (`src/components/Header.jsx`)
**Before**: Using lucide-react icons (Facebook, Instagram, Linkedin)
**After**: Using authentic brand logo PNG images

```jsx
// Imports added
import facebookIcon from '../images/facebook-new-icon.png';
import instagramIcon from '../images/instagram-new-icon.png';
import linkedinIcon from '../images/linkedin-icon.png';

// Icons replaced in top bar social section
<img src={facebookIcon} alt="Facebook" style={{ width: '16px', height: '16px' }} />
<img src={instagramIcon} alt="Instagram" style={{ width: '16px', height: '16px' }} />
<img src={linkedinIcon} alt="LinkedIn" style={{ width: '16px', height: '16px' }} />
```

### 2. Footer Component (`src/components/Footer.jsx`)
**Before**: Using lucide-react icons (Facebook, Instagram, Linkedin)
**After**: Using authentic brand logo PNG images

```jsx
// Imports added
import facebookIcon from '../images/facebook-new-icon.png';
import instagramIcon from '../images/instagram-new-icon.png';
import linkedinIcon from '../images/linkedin-icon.png';

// Icons replaced with images
<img src={facebookIcon} alt="Facebook" style={{ width: '20px', height: '20px' }} />
<img src={instagramIcon} alt="Instagram" style={{ width: '20px', height: '20px' }} />
<img src={linkedinIcon} alt="LinkedIn" style={{ width: '20px', height: '20px' }} />
```

### 3. Contact Page (`src/Contact.jsx`)
**Before**: Using lucide-react icons
**After**: Using authentic brand logo PNG images

**Updated Sections**:
- Contact cards section (Follow Us card)
- Social media post headers (Facebook Update, Instagram Update)
- Social media links with brand logos

```jsx
// Imports added
import facebookIcon from './images/facebook-new-icon.png';
import instagramIcon from './images/instagram-new-icon.png';
import linkedinIcon from './images/linkedin-icon.png';
import youtubeIcon from './images/youtube-icon.png';

// Icons replaced throughout
<img src={facebookIcon} alt="Facebook" style={{ width: '28px', height: '28px' }} />
<img src={instagramIcon} alt="Instagram" style={{ width: '28px', height: '28px' }} />
<img src={linkedinIcon} alt="LinkedIn" style={{ width: '28px', height: '28px' }} />
<img src={youtubeIcon} alt="YouTube" style={{ width: '28px', height: '28px' }} />
```

### 4. Insight Detail Page (`src/InsightDetail.jsx`)
**Before**: Text-only share buttons
**After**: Share buttons with brand logo images

```jsx
// Imports added
import facebookIcon from './images/facebook-new-icon.png';
import linkedinIcon from './images/linkedin-icon.png';

// Share buttons updated
<button className="share-btn facebook">
  <img src={facebookIcon} alt="Facebook" style={{ width: '18px', height: '18px', marginRight: '6px' }} />
  Facebook
</button>

<button className="share-btn twitter">
  <svg>...</svg> // Twitter/X logo as SVG
  Twitter
</button>

<button className="share-btn linkedin">
  <img src={linkedinIcon} alt="LinkedIn" style={{ width: '18px', height: '18px', marginRight: '6px' }} />
  LinkedIn
</button>
```

---

## Brand Logo Files Used

Located in `src/images/`:

| Platform | File Name | Size |
|----------|-----------|------|
| Facebook | `facebook-new-icon.png` | PNG |
| Instagram | `instagram-new-icon.png` | PNG |
| LinkedIn | `linkedin-icon.png` | PNG |
| YouTube | `youtube-icon.png` | PNG |

---

## Icon Sizes by Location

| Location | Size | Usage |
|----------|------|-------|
| Header/Navbar | 16px × 16px | Top bar social links |
| Footer | 20px × 20px | Social media links |
| Contact Page (Cards) | 28px × 28px | Follow Us section |
| Contact Page (Headers) | 20px × 20px | Post section titles |
| Insight Detail (Share) | 18px × 18px | Share buttons |

---

## Benefits

✅ **Authentic Branding**: Using official brand logos instead of generic icons
✅ **Professional Look**: More recognizable and trustworthy appearance
✅ **Consistent Design**: Same logos used across all pages
✅ **Better UX**: Users instantly recognize the platforms
✅ **Brand Guidelines**: Follows social media platform branding guidelines

---

## Twitter/X Note

For Twitter (now X), we're using an inline SVG of the new X logo since there's no PNG file in the images folder. This ensures we're using the current brand identity.

---

## Where Icons Appear

### Header/Navbar
- Top bar social links (Facebook, Instagram, LinkedIn)

### Footer
- Facebook link
- Instagram link
- LinkedIn link

### Contact Page
- Follow Us card with all 4 platforms
- Facebook post section header
- Instagram post section header
- Social media links in Follow Us section

### Insight Detail Page
- Share buttons (Facebook, Twitter/X, LinkedIn)

### Team Page
- LinkedIn icons for team member profiles (still using lucide-react for consistency with other contact icons)

---

## Maintenance

If you need to update the social media icons:

1. Replace the PNG files in `src/images/` folder
2. Keep the same file names for automatic updates
3. Recommended sizes: 512px × 512px or higher for best quality
4. Use transparent backgrounds (PNG format)

---

## Alternative: Using React Icons Library

If you prefer using an icon library instead of image files, consider:

```bash
npm install react-icons
```

Then import official brand icons:
```jsx
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
```

This provides:
- Scalable vector icons
- Consistent styling
- Smaller bundle size
- Easy color customization

---

## Summary

All social media icons have been updated to use authentic brand logos from PNG image files. This provides a more professional and recognizable appearance across the website while maintaining consistency with official brand guidelines.
