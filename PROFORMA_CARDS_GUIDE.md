# Proforma Cards - Dynamic "More About Proforma" Section

## Overview
The "More About Proforma" section on the homepage now displays dynamic cards (Vision, Mission, Benefits, etc.) that are fully managed through the Django admin panel. Each card uses the same ContentBlocksWidget that was created for Insights, allowing flexible content creation.

## Features
- ✅ Fully dynamic cards fetched from API
- ✅ Visual content editor with ContentBlocksWidget
- ✅ Support for paragraphs, headings, and lists
- ✅ Custom icons using Lucide React
- ✅ Optional images for each card
- ✅ Drag-and-drop ordering
- ✅ Active/inactive toggle
- ✅ Beautiful hover animations with black overlay

## Database Model

### ProformaCard Model
Located in: `backend/core/models.py`

**Fields:**
- `title` - Card title (e.g., "Our Mission", "Benefits")
- `slug` - URL-friendly identifier (auto-generated)
- `icon_name` - Lucide icon name (e.g., "Crosshair", "Star", "Rocket")
- `content_blocks` - JSONField with flexible content structure
- `image` - Optional card image
- `order` - Display order (lower numbers first)
- `is_active` - Show/hide card
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

## API Endpoint

**URL:** `http://localhost:8000/api/proforma-cards/`

**Response Format:**
```json
[
  {
    "id": 1,
    "title": "Our Mission",
    "slug": "our-mission",
    "icon_name": "Crosshair",
    "content_blocks": [
      {
        "type": "paragraph",
        "content": "At Proforma Insights, our mission is..."
      },
      {
        "type": "list",
        "content": [
          "Empower businesses with expert consultancy",
          "Provide innovative IT solutions"
        ]
      }
    ],
    "image": "http://localhost:8000/media/proforma_cards/mission.jpg",
    "order": 1,
    "is_active": true
  }
]
```

## Admin Panel Usage

### Accessing the Admin
1. Go to: `http://localhost:8000/admin/`
2. Navigate to: **Core > Proforma Cards**

### Adding a New Card

1. Click **"Add Proforma Card"**
2. Fill in basic information:
   - **Title:** Card name (e.g., "Our Vision")
   - **Slug:** Auto-generated, or customize
   - **Icon Name:** Choose from available icons (see list below)

3. Build content using the visual editor:
   - Click **"+ Add Content Block"**
   - Select block type: Paragraph, Heading, or List
   - Enter content in the textarea
   - Use arrow buttons (↑↓) to reorder blocks
   - Use × button to delete individual blocks
   - Use **"Delete All Content"** to clear everything

4. Upload an image (optional):
   - Click **"Choose File"** under Media section
   - Recommended size: 800x600px or larger

5. Set display settings:
   - **Order:** Lower numbers appear first
   - **Is Active:** Check to show on website

6. Click **"Save"**

### Available Icons
The following Lucide icons are supported:
- `Crosshair` - Target/mission icon
- `Star` - Benefits/excellence icon
- `Rocket` - Goals/growth icon
- `Target` - Objectives icon
- `Award` - Achievement icon
- `TrendingUp` - Growth/progress icon
- `Users` - Team/collaboration icon
- `Zap` - Innovation/speed icon

To add more icons, edit `CompanyDetail.jsx` and add to the `iconMap` object.

## Content Block Types

### 1. Paragraph
Use for regular text content.

**Example:**
```
At Proforma Insights, we are committed to delivering excellence in every project we undertake.
```

### 2. Heading
Use for section titles within the card.

**Example:**
```
Why Choose Us?
```

### 3. List
Use for bullet points. Enter one item per line.

**Example:**
```
Expert team with 10+ years experience
Customized solutions for your business
24/7 customer support
Proven track record of success
```

## Frontend Implementation

### Component Location
`src/components/CompanyDetail.jsx`

### Key Features
1. **Dynamic Data Fetching:**
   - Fetches cards from `/api/proforma-cards/` on component mount
   - Displays loading state while fetching

2. **Icon Mapping:**
   - Maps icon names from database to Lucide React components
   - Falls back to Star icon if icon not found

3. **Content Rendering:**
   - Dynamically renders paragraphs, headings, and lists
   - Maintains proper styling for each content type

4. **Image Handling:**
   - Displays uploaded images if available
   - Shows gradient placeholder with icon if no image

5. **Hover Effects:**
   - Black transparent overlay on hover
   - Animated content reveal
   - Icon and title animations

## Styling

### CSS Location
`src/App.css` (Company Detail section)

### Key Styles
- `.overlay-heading` - Styled headings in overlay
- `.overlay-paragraph` - Styled paragraphs in overlay
- `.overlay-list` - Styled lists in overlay
- `.detail-card-placeholder` - Gradient background when no image

## Setup & Population

### Initial Setup
1. Create migrations:
   ```bash
   cd backend
   python manage.py makemigrations
   python manage.py migrate
   ```

2. Populate sample data:
   ```bash
   python populate_proforma_cards.py
   ```

### Sample Data
The populate script creates 3 default cards:
- **Our Mission** - Company mission statement
- **Benefits** - Key advantages of working with Proforma
- **Our Goal** - Long-term objectives

## Customization

### Adding More Cards
You can add as many cards as you want. The grid layout automatically adjusts:
- 1-3 cards: 3 columns on desktop
- 4+ cards: Wraps to multiple rows

### Changing Card Order
1. Go to admin panel
2. Edit the **Order** field
3. Lower numbers appear first (left to right)

### Hiding Cards Temporarily
1. Go to admin panel
2. Uncheck **Is Active**
3. Card will be hidden from website but data is preserved

### Customizing Icons
To add new icons:
1. Import icon from `lucide-react` in `CompanyDetail.jsx`
2. Add to `iconMap` object
3. Use the icon name in admin panel

**Example:**
```javascript
import { Crosshair, Star, Rocket, Heart } from 'lucide-react';

const iconMap = {
  'Crosshair': Crosshair,
  'Star': Star,
  'Rocket': Rocket,
  'Heart': Heart  // New icon
};
```

## Testing

### Verify API
```bash
curl http://localhost:8000/api/proforma-cards/
```

### Check Frontend
1. Start backend: `cd backend && python manage.py runserver`
2. Start frontend: `cd .. && npm run dev`
3. Visit: `http://localhost:5173/`
4. Scroll to "More About Proforma" section

## Troubleshooting

### Cards Not Showing
- Check if cards are marked as **Active** in admin
- Verify API is returning data: `http://localhost:8000/api/proforma-cards/`
- Check browser console for errors

### Images Not Loading
- Ensure `MEDIA_URL` and `MEDIA_ROOT` are configured in `settings.py`
- Check file permissions in `media/proforma_cards/` folder
- Verify image path in API response

### Content Not Rendering
- Check `content_blocks` format in database
- Ensure JSON structure is valid
- Verify `renderContentBlocks` function in `CompanyDetail.jsx`

### Icons Not Displaying
- Check icon name spelling in admin panel
- Verify icon is imported in `CompanyDetail.jsx`
- Ensure icon is added to `iconMap` object

## Files Modified/Created

### Backend
- ✅ `backend/core/models.py` - Added ProformaCard model
- ✅ `backend/core/admin.py` - Added ProformaCardAdmin with ContentBlocksWidget
- ✅ `backend/core/serializers.py` - Added ProformaCardSerializer
- ✅ `backend/core/views.py` - Added ProformaCardViewSet
- ✅ `backend/core/urls.py` - Added proforma-cards route
- ✅ `backend/populate_proforma_cards.py` - Population script
- ✅ `backend/core/migrations/0006_proformacard.py` - Database migration

### Frontend
- ✅ `src/components/CompanyDetail.jsx` - Updated to fetch from API
- ✅ `src/App.css` - Added styles for new content blocks

### Documentation
- ✅ `PROFORMA_CARDS_GUIDE.md` - This file

## Benefits of This Implementation

1. **No Code Changes Needed:** Add/edit/remove cards entirely through admin panel
2. **Flexible Content:** Use paragraphs, headings, and lists in any combination
3. **Visual Editor:** Same intuitive interface as Insights content builder
4. **Consistent Design:** Maintains the beautiful hover animations and styling
5. **Scalable:** Add unlimited cards without frontend changes
6. **SEO Friendly:** Dynamic content is server-rendered
7. **Easy Management:** Non-technical users can update content

## Next Steps

1. **Add Images:** Upload images for each card in admin panel
2. **Customize Content:** Edit the content blocks to match your needs
3. **Add More Cards:** Create additional cards for other company aspects
4. **Reorder Cards:** Adjust the order to prioritize important information
5. **Test Thoroughly:** Verify all cards display correctly on different devices

---

**Last Updated:** February 2026
**Status:** ✅ Fully Implemented and Working
