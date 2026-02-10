# Frontend-Backend Integration Guide

## ✅ What's Been Connected

The React frontend is now integrated with the Django backend API. Here's what's dynamic:

### 1. **Homepage Slider** (`HomePage.jsx`)
- Fetches slider images from `/api/slider/`
- Falls back to static images if API fails
- Displays title, subtitle, and button from database

### 2. **Services Section** (`OurServices.jsx`)
- Fetches services from `/api/services/`
- Dynamically renders service icons, titles, descriptions
- Uses icon mapping for Lucide icons
- Falls back to static data if API unavailable

### 3. **Contact Form** (`Contact.jsx`)
- Submits form data to `/api/contact/`
- Stores inquiries in Django database
- No longer uses EmailJS
- Admin can view submissions in admin panel

### 4. **Insights/Blog** (`Insights.jsx`)
- Fetches blog posts from `/api/insights/`
- Displays dynamic content with images
- Falls back to static data if needed

## 🔧 How It Works

### API Service (`src/services/api.js`)
Central API configuration file that handles all backend communication:

```javascript
import api from './services/api';

// Fetch services
const services = await api.getServices();

// Submit contact form
await api.submitContact(formData);
```

### Data Flow
1. **Component mounts** → Calls API service
2. **API service** → Fetches from Django backend
3. **Backend** → Returns JSON data
4. **Component** → Updates state and renders

### Fallback Strategy
All components have static fallback data:
- If API fails, shows static content
- Ensures site always works
- Graceful degradation

## 📝 Adding Content via Admin

1. **Start both servers:**
   ```bash
   # Terminal 1 - Backend
   cd backend
   .\venv\Scripts\activate
   python manage.py runserver 8000

   # Terminal 2 - Frontend  
   cd ..
   npm run dev
   ```

2. **Access admin panel:**
   - URL: http://localhost:8000/admin/
   - Username: `admin`
   - Password: `admin123`

3. **Add content:**
   - **Services**: Add/edit services with icons, descriptions
   - **Slider Images**: Upload images for homepage carousel
   - **Insights**: Create blog posts with images
   - **Team Members**: Add team profiles
   - **Company Stats**: Update statistics
   - **Contact Inquiries**: View form submissions

4. **See changes:**
   - Refresh frontend (http://localhost:5173/)
   - Changes appear immediately

## 🎯 What's Still Static

These components still use static data (can be made dynamic later):

- **Team Page** - Team member profiles
- **About Page** - Company history, values
- **Services Detail Pages** - Individual service pages
- **Company Stats Counter** - Statistics numbers
- **Footer** - Company info, social links
- **Header** - Navigation, contact info

## 🚀 Making More Components Dynamic

To make other components dynamic:

### Example: Team Page

1. **Update component:**
```javascript
import { useState, useEffect } from 'react';
import api from './services/api';

export const Team = () => {
  const [team, setTeam] = useState([]);
  
  useEffect(() => {
    api.getTeamMembers()
      .then(data => setTeam(data))
      .catch(err => console.error(err));
  }, []);
  
  return (
    <div>
      {team.map(member => (
        <div key={member.id}>
          <img src={`http://localhost:8000${member.image}`} />
          <h3>{member.name}</h3>
          <p>{member.position}</p>
        </div>
      ))}
    </div>
  );
};
```

2. **Add data in admin panel**
3. **Refresh page**

## 🔍 Testing the Integration

### Test Contact Form:
1. Go to http://localhost:5173/contact
2. Fill out the form
3. Submit
4. Check admin panel: http://localhost:8000/admin/core/contactinquiry/
5. Your submission should appear!

### Test Services:
1. Go to admin: http://localhost:8000/admin/core/service/
2. Add a new service
3. Refresh homepage: http://localhost:5173/
4. New service appears in "Our Services" section!

### Test Insights:
1. Go to admin: http://localhost:8000/admin/core/insight/
2. Add a blog post with image
3. Go to: http://localhost:5173/insights
4. Your post appears!

## 🐛 Troubleshooting

### CORS Errors:
- Make sure backend is running on port 8000
- Check `settings.py` has correct CORS settings

### Images Not Loading:
- Images should be at: `http://localhost:8000/media/...`
- Check Django is serving media files
- Verify image was uploaded in admin

### API Not Responding:
- Check backend server is running
- Visit http://localhost:8000/api/ directly
- Check browser console for errors

### Data Not Updating:
- Hard refresh browser (Ctrl+Shift+R)
- Check admin panel has data
- Verify API endpoint in browser

## 📦 Production Deployment

For production, update API base URL:

```javascript
// src/services/api.js
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
```

Then set environment variable:
```bash
REACT_APP_API_URL=https://your-backend.com/api
```

## 🎉 Summary

Your website is now **partially dynamic**! The main sections (services, insights, contact, slider) pull data from Django. You can manage all content through the beautiful Jazzmin admin panel without touching code.

Next steps:
1. Add more content in admin panel
2. Make remaining pages dynamic (team, stats, etc.)
3. Customize admin panel further
4. Deploy to production
