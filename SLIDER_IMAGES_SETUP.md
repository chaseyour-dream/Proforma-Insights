# Slider Images - Dynamic Setup

## Current Status: ✅ FULLY DYNAMIC

The slider images on the homepage are **fully dynamic** and fetch from the Django backend API.

## How It Works

### Backend (Django)
1. **Model**: `SliderImage` in `core/models.py`
   - Fields: title, subtitle, image, button_text, button_link, order, is_active
   - Images stored in `media/slider/` directory

2. **API Endpoint**: `/api/slider/`
   - ViewSet: `SliderImageViewSet` in `core/views.py`
   - Serializer: `SliderImageSerializer` in `core/serializers.py`
   - Returns only active slider images ordered by `order` field

3. **Admin Panel**: Available at `/admin/core/sliderimage/`
   - Add/edit/delete slider images
   - Upload images
   - Set order, title, subtitle, button text and link
   - Toggle active status

### Frontend (React)
1. **API Service**: `api.getSliderImages()` in `src/services/api.js`
   - Fetches slider data from backend

2. **HomePage Component**: `src/HomePage.jsx`
   - Fetches slider images on mount
   - Falls back to static images if API fails
   - Shows loading state while fetching

3. **ImageSlider Component**: `src/components/ImageSlider.jsx`
   - Supports both object format (from API) and string URLs (fallback)
   - Displays dynamic title, subtitle, and button text
   - Button links are dynamic based on API data
   - Auto-plays through slides
   - Manual navigation with prev/next buttons
   - Dot indicators for slide selection

## Data Flow

```
Django Admin → SliderImage Model → API Endpoint → React Frontend → ImageSlider Component
```

## Adding Slider Images

### Option 1: Via Admin Panel (Recommended)
1. Go to http://localhost:8000/admin/core/sliderimage/
2. Click "Add Slider Image"
3. Fill in:
   - Title (required)
   - Subtitle (optional)
   - Upload Image (required)
   - Button Text (optional, default: "Learn More")
   - Button Link (optional, default: "/about")
   - Order (for sorting)
   - Is Active (checkbox)
4. Save

### Option 2: Via Populate Script
1. Run the populate script:
   ```bash
   cd backend
   python manage.py shell < populate_slider_images.py
   ```
   Or on Windows PowerShell:
   ```powershell
   Get-Content populate_slider_images.py | python manage.py shell
   ```

2. This creates slider entries WITHOUT images
3. You must upload images via admin panel afterward

## API Response Format

```json
[
  {
    "id": 1,
    "title": "Welcome to Proforma",
    "subtitle": "Professional Solutions for Your Success",
    "image": "http://localhost:8000/media/slider/image1.jpg",
    "button_text": "Learn More",
    "button_link": "/about",
    "order": 1,
    "is_active": true,
    "created_at": "2024-01-01T00:00:00Z"
  }
]
```

## Testing

### Test API Endpoint
```bash
curl http://localhost:8000/api/slider/
```

### Check in Browser
1. Start Django server: `python manage.py runserver`
2. Start React dev server: `npm run dev`
3. Visit homepage
4. Slider should display images from database
5. Check browser console for any errors

## Features

✅ Dynamic content from database
✅ Image upload support
✅ Customizable title and subtitle per slide
✅ Custom button text and links
✅ Ordering control
✅ Active/inactive toggle
✅ Auto-play functionality
✅ Manual navigation
✅ Responsive design
✅ Fallback to static images if API fails

## Notes

- Images are stored in `backend/media/slider/`
- Only active slider images are displayed
- Images are ordered by the `order` field
- If no images exist in database, falls back to static images from `imageUrls.js`
- The slider auto-plays every 2 seconds (configurable)
