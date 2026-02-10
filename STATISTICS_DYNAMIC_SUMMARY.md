# Company Statistics - Dynamic Setup Summary

## ✅ FULLY DYNAMIC - All Statistics Fetch from API

Company statistics are displayed with animated counters on multiple pages and are **100% dynamic** from the Django backend.

## Where Statistics Appear

### 1. **About Page** (`/about`)
- Uses `<StatsCounter />` component
- Animated counter with scroll-triggered animation
- Shows statistics with custom suffixes (e.g., "500+", "15K")

### 2. **Team Page** (`/team`)
- Now uses the same `<StatsCounter />` component
- Consistent animated counter experience
- Same data source as About page

### 3. **HomePage** (if needed)
- Can easily add `<StatsCounter />` component anywhere

## How It Works

### Backend (Django)

**Model**: `CompanyStat` in `core/models.py`
```python
class CompanyStat(models.Model):
    label = models.CharField(max_length=100)  # e.g., "Happy Clients"
    value = models.IntegerField()              # e.g., 500
    suffix = models.CharField(max_length=10)   # e.g., "+", "K"
    icon_name = models.CharField(max_length=50) # e.g., "Users", "Award"
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
```

**API Endpoint**: `/api/stats/`
- ViewSet: `CompanyStatViewSet` in `core/views.py`
- Serializer: `CompanyStatSerializer` in `core/serializers.py`
- Returns only active stats ordered by `order` field

**Admin Panel**: `/admin/core/companystat/`
- Add/edit/delete statistics
- Set label, value, suffix, icon
- Control order and active status

### Frontend (React)

**StatsCounter Component**: `src/components/StatsCounter.jsx`
- Fetches stats from API on mount
- Animated counter with IntersectionObserver
- Counts up from 0 to target value when visible
- Supports custom suffixes ("+", "K", etc.)

**API Service**: `api.getCompanyStats()` in `src/services/api.js`

## Features

✅ **Animated Counters**: Numbers count up smoothly when scrolled into view
✅ **Scroll-Triggered**: Animation starts only when user scrolls to section
✅ **Custom Suffixes**: Support for "+", "K", "M", etc.
✅ **Icon Support**: Can specify icon names (though not currently displayed)
✅ **Ordering**: Control display order via `order` field
✅ **Active/Inactive**: Toggle visibility without deleting
✅ **Reusable Component**: Same component used on multiple pages

## Data Flow

```
Django Admin → CompanyStat Model → API Endpoint → React Component → Animated Display
```

## Managing Statistics

### Via Admin Panel (Recommended)

1. Go to http://localhost:8000/admin/core/companystat/
2. Click "Add Company Stat"
3. Fill in:
   - **Label**: Description (e.g., "Happy Clients")
   - **Value**: Number (e.g., 500)
   - **Suffix**: Optional (e.g., "+", "K")
   - **Icon Name**: Optional (e.g., "Users", "Award", "TrendingUp")
   - **Order**: For sorting (lower numbers appear first)
   - **Is Active**: Checkbox to show/hide
4. Save

### Via Populate Script

The `populate_all_data.py` script includes company stats:

```bash
cd backend
python manage.py shell < populate_all_data.py
```

Or on Windows PowerShell:
```powershell
Get-Content populate_all_data.py | python manage.py shell
```

## Example Statistics

```json
[
  {
    "id": 1,
    "label": "Happy Clients",
    "value": 500,
    "suffix": "+",
    "icon_name": "Users",
    "order": 1,
    "is_active": true
  },
  {
    "id": 2,
    "label": "Projects Completed",
    "value": 15,
    "suffix": "K",
    "icon_name": "Briefcase",
    "order": 2,
    "is_active": true
  },
  {
    "id": 3,
    "label": "Years Experience",
    "value": 10,
    "suffix": "+",
    "icon_name": "Award",
    "order": 3,
    "is_active": true
  }
]
```

## Testing

### Test API Endpoint
```bash
curl http://localhost:8000/api/stats/
```

### Check in Browser
1. Start Django server: `python manage.py runserver`
2. Start React dev server: `npm run dev`
3. Visit `/about` or `/team` page
4. Scroll to statistics section
5. Watch numbers animate from 0 to target value

## Component Usage

To add statistics to any page:

```jsx
import { StatsCounter } from './components/StatsCounter';

export const YourPage = () => {
  return (
    <div>
      <Header />
      <StatsCounter />
      {/* Other content */}
      <Footer />
    </div>
  );
};
```

## Customization

### Change Animation Speed
Edit `StatsCounter.jsx`:
```javascript
const increment = Math.ceil(end / 60); // Change 60 to adjust speed
const timer = setInterval(() => {
  // ...
}, 30); // Change 30ms interval
```

### Change Section Title
Edit `StatsCounter.jsx`:
```javascript
<h2 className="stats-counter-title">Your Custom Title</h2>
<p className="stats-counter-subtitle">Your subtitle</p>
```

## Current Implementation

### About Page
- ✅ Uses StatsCounter component
- ✅ Fetches from API
- ✅ Animated counters
- ✅ Scroll-triggered

### Team Page
- ✅ Now uses StatsCounter component (updated)
- ✅ Fetches from API
- ✅ Animated counters
- ✅ Consistent with About page

## Benefits

1. **Single Source of Truth**: Update stats once in admin, reflects everywhere
2. **No Code Changes**: Add/edit/remove stats without touching code
3. **Consistent Display**: Same component ensures uniform appearance
4. **Professional Animation**: Smooth counting animation enhances UX
5. **Performance**: Lazy loading with IntersectionObserver
6. **Maintainable**: Easy to update and manage

## Notes

- Statistics animate only once when first scrolled into view
- Animation is smooth and performant using requestAnimationFrame
- Falls back gracefully if API fails
- Loading states handled properly
- Empty states handled with messages
