# API Testing Guide

## Quick API Tests

Open these URLs in your browser to test the API:

### 1. **Services API**
```
http://localhost:8000/api/services/
```
Should return: List of services (empty array if no data added yet)

### 2. **Insights API**
```
http://localhost:8000/api/insights/
```
Should return: List of blog posts

### 3. **Slider Images API**
```
http://localhost:8000/api/slider/
```
Should return: List of slider images

### 4. **Team Members API**
```
http://localhost:8000/api/team/
```
Should return: List of team members

### 5. **Company Stats API**
```
http://localhost:8000/api/stats/
```
Should return: List of statistics

### 6. **Company Info API**
```
http://localhost:8000/api/company-info/current/
```
Should return: Company information

## Test Contact Form Submission

Use this curl command or Postman:

```bash
curl -X POST http://localhost:8000/api/contact/ \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "subject": "Test Inquiry",
    "message": "This is a test message"
  }'
```

Or use JavaScript in browser console (on http://localhost:5173):

```javascript
fetch('http://localhost:8000/api/contact/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    first_name: 'John',
    last_name: 'Doe',
    email: 'john@example.com',
    phone: '1234567890',
    subject: 'Test Inquiry',
    message: 'This is a test message'
  })
})
.then(res => res.json())
.then(data => console.log('Success:', data))
.catch(err => console.error('Error:', err));
```

## Add Sample Data

### Via Admin Panel:

1. Go to: http://localhost:8000/admin/
2. Login: admin / admin123
3. Add sample data:

#### Add a Service:
- Click "Services" → "Add Service"
- Title: "Accounting Services"
- Slug: "accounting"
- Icon Name: "Calculator"
- Short Description: "Professional accounting services"
- Full Description: "Detailed description here"
- Order: 1
- Is Active: ✓
- Save

#### Add a Slider Image:
- Click "Slider Images" → "Add Slider Image"
- Title: "Welcome to Proforma"
- Subtitle: "Your trusted business partner"
- Upload an image
- Button Text: "Learn More"
- Button Link: "/about"
- Order: 1
- Is Active: ✓
- Save

#### Add an Insight:
- Click "Insights" → "Add Insight"
- Title: "Business Growth in 2024"
- Slug: "business-growth-2024"
- Excerpt: "Short description"
- Content: "Full article content"
- Upload an image
- Category: "Business"
- Author: "Proforma Team"
- Read Time: "5 min read"
- Published Date: Today's date
- Is Published: ✓
- Save

### Via Django Shell:

```bash
cd backend
.\venv\Scripts\activate
python manage.py shell
```

```python
from core.models import Service, SliderImage, Insight
from datetime import date

# Add a service
Service.objects.create(
    title="Accounting Services",
    slug="accounting",
    icon_name="Calculator",
    short_description="Professional accounting services",
    full_description="Comprehensive accounting solutions",
    features=["Bookkeeping", "Tax Filing", "Financial Reports"],
    order=1,
    is_active=True
)

# Add an insight
Insight.objects.create(
    title="Business Growth Strategies",
    slug="business-growth-2024",
    excerpt="Learn effective strategies for business growth",
    content="Full content here...",
    category="Business",
    author="Proforma Team",
    read_time="5 min read",
    published_date=date.today(),
    is_published=True
)

print("Sample data added!")
```

## Verify Integration

1. **Add data in admin panel**
2. **Open frontend**: http://localhost:5173/
3. **Check browser console** for API calls
4. **Verify data appears** on the page

### Expected Behavior:

- **Homepage**: Shows slider images from database
- **Services Section**: Shows services from database
- **Insights Page**: Shows blog posts from database
- **Contact Form**: Submits to database (check admin panel)

### If Data Doesn't Appear:

1. Check browser console for errors
2. Verify API returns data: http://localhost:8000/api/services/
3. Check CORS settings in Django
4. Hard refresh browser (Ctrl+Shift+R)
5. Check both servers are running

## Success Indicators

✅ API endpoints return JSON data
✅ No CORS errors in browser console
✅ Frontend displays "Loading..." then shows data
✅ Contact form submissions appear in admin panel
✅ New content added in admin appears on frontend

## Common Issues

### Empty Arrays `[]`:
- Normal if no data added yet
- Add data via admin panel

### CORS Error:
- Check backend settings.py has correct CORS config
- Verify frontend is on port 5173
- Restart backend server

### 404 Not Found:
- Check URL is correct
- Verify backend is running on port 8000
- Check URL patterns in Django

### Images Not Loading:
- Upload images via admin panel
- Check media URL: http://localhost:8000/media/
- Verify MEDIA_ROOT and MEDIA_URL in settings.py
