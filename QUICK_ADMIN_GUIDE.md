# 🚀 Quick Admin Guide - Managing Your Website

## 🔐 Login

**URL**: `http://localhost:8000/admin/`  
**Username**: `admin`  
**Password**: `admin123`

## 📝 Common Tasks

### 1. Update About Page Text

**Admin → Company Information → Edit**

- **Hero Title**: Main title on About page
- **Hero Subtitle**: Description under title
- **History Title**: "Our Journey" section title
- **History Text**: Company history paragraph

**Save** → Refresh About page → Done! ✅

### 2. Update Company Statistics

**Admin → Company Statistics**

Edit any stat:
- **Label**: "Happy Clients"
- **Value**: 800 (change to any number)
- **Suffix**: "+" (or "%", "K", etc.)
- **Icon Name**: "Users" (or "Briefcase", "Award")
- **Order**: Display order (1, 2, 3, 4)
- **Is Active**: ✓ (show) or ✗ (hide)

**Save** → Refresh About/Team page → Done! ✅

### 3. Add Core Values

**Admin → Company Information → Edit**

In **Values** field (JSON format):
```json
[
  {
    "icon_name": "Award",
    "title": "Excellence",
    "description": "Your description here"
  }
]
```

**Available Icons**: Award, Users, Clock, Target, TrendingUp

**Save** → Refresh About page → Done! ✅

### 4. Add Key Benefits

**Admin → Company Information → Edit**

In **Benefits** field (JSON format):
```json
[
  "First benefit here",
  "Second benefit here",
  "Third benefit here"
]
```

**Save** → Refresh About page → Done! ✅

### 5. Add a Service

**Admin → Services → Add Service**

- **Title**: "Business Consulting"
- **Slug**: (auto-generated)
- **Icon Name**: "Briefcase"
- **Short Description**: Brief description
- **Full Description**: Detailed description
- **Features**: `["Feature 1", "Feature 2"]`
- **Image**: Upload (optional)
- **Order**: 5
- **Is Active**: ✓

**Save** → Appears on homepage & services page! ✅

### 6. Add a Team Member

**Admin → Team Members → Add Team Member**

- **Name**: "John Doe"
- **Position**: "Senior Consultant"
- **Bio**: Short biography
- **Email**: "john@example.com"
- **Phone**: "+977-XXX-XXXXXXX"
- **LinkedIn**: URL (optional)
- **Image**: Upload photo
- **Order**: 8
- **Is Active**: ✓

**Save** → Appears on team page! ✅

### 7. Add a Blog Post

**Admin → Insights → Add Insight**

- **Title**: "Your Blog Title"
- **Slug**: (auto-generated)
- **Excerpt**: Short summary
- **Content**: Full article text
- **Category**: "Business" / "Tax" / "Technology"
- **Author**: "Your Name"
- **Read Time**: "5 min read"
- **Image**: Upload featured image
- **Published Date**: Select date
- **Is Published**: ✓
- **Is Featured**: ✓ (optional - shows on top)

**Save** → Appears on insights page! ✅

### 8. Add Slider Image

**Admin → Slider Images → Add Slider Image**

- **Title**: "Welcome to Proforma"
- **Subtitle**: "Your trusted partner"
- **Image**: Upload image (1920x1080 recommended)
- **Button Text**: "Learn More" (optional)
- **Button Link**: "/about" (optional)
- **Order**: 1
- **Is Active**: ✓

**Save** → Appears on homepage slider! ✅

### 9. View Contact Form Submissions

**Admin → Contact Inquiries**

- View all form submissions
- Mark as read: ✓
- Mark as responded: ✓
- Filter by date, status

## 🎨 JSON Field Examples

### Core Values Format:
```json
[
  {
    "icon_name": "Award",
    "title": "Excellence",
    "description": "Commitment to quality"
  },
  {
    "icon_name": "Users",
    "title": "Teamwork",
    "description": "Collaboration is key"
  }
]
```

### Service Features Format:
```json
[
  "Financial Planning",
  "Tax Optimization",
  "Compliance Management",
  "Strategic Consulting"
]
```

### Benefits Format:
```json
[
  "Expert team of professionals",
  "Proven track record",
  "24/7 customer support"
]
```

## 🔍 Tips

### Making Changes Visible:
1. Save in admin panel
2. Go to frontend page
3. **Hard refresh**: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
4. Changes should appear!

### If Changes Don't Appear:
1. Check **Is Active** is checked ✓
2. Clear browser cache
3. Try incognito/private mode
4. Check browser console for errors (F12)

### Image Upload Tips:
- **Team Photos**: 400x400px, square format
- **Service Images**: 800x600px, landscape
- **Slider Images**: 1920x1080px, landscape
- **Blog Images**: 1200x630px, landscape
- **Format**: JPG or PNG
- **Size**: Keep under 2MB for fast loading

### Order Field:
- Lower numbers appear first
- Example: Order 1, 2, 3, 4
- Use gaps (10, 20, 30) to easily insert items later

## ⚠️ Important Notes

### Company Information:
- **Only ONE record** can exist
- Edit the existing record, don't create new ones
- Contains all About page content

### JSON Fields:
- Must be valid JSON format
- Use double quotes `"` not single quotes `'`
- Check for missing commas
- Use online JSON validator if needed

### Slugs:
- Auto-generated from title
- Used in URLs (e.g., `/services/accounting`)
- Must be unique
- Can be edited manually if needed

## 🆘 Troubleshooting

### "Only one CompanyInfo instance is allowed":
- You tried to create a second Company Information record
- Edit the existing one instead

### JSON Parse Error:
- Invalid JSON format in Values or Benefits field
- Check for:
  - Missing commas
  - Single quotes instead of double quotes
  - Missing brackets

### Image Not Showing:
- Check file size (under 2MB)
- Check format (JPG/PNG)
- Check backend is running
- Check media URL in settings

### Changes Not Appearing:
- Hard refresh: `Ctrl + Shift + R`
- Check "Is Active" is checked
- Check "Is Published" is checked (for insights)
- Clear browser cache

## 📞 Quick Reference

| Task | Location | Key Field |
|------|----------|-----------|
| Update About text | Company Information | hero_title, history_text |
| Update stats | Company Statistics | value, label |
| Add service | Services | title, features |
| Add team member | Team Members | name, position |
| Add blog post | Insights | title, content |
| Add slider | Slider Images | image, title |
| View contacts | Contact Inquiries | - |

---

**Remember**: Always click **Save** after making changes! 💾
