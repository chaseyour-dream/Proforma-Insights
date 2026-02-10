# ✅ Testing Insight Detail Pages

## 🎯 Quick Test

### Step 1: View Insights List
1. Open browser: `http://localhost:5174/insights`
2. You should see 4 blog post cards
3. Each card has a "Read Full Article" button

### Step 2: Click "Read Full Article"
1. Click on any "Read Full Article" button
2. Should navigate to: `/insights/{slug}`
3. Full article should display with:
   - Breadcrumb navigation
   - Category badge
   - Title
   - Author, date, read time
   - Featured image (if uploaded)
   - Full article content
   - Share buttons
   - "Back to All Insights" button

### Step 3: Test Navigation
1. Click "Back to All Insights"
2. Should return to insights list page
3. Click breadcrumb "Insights" link
4. Should also return to insights list

## 📝 Available Test Articles

### 1. Accounting Best Practices for Small Businesses
**URL**: `http://localhost:5174/insights/accounting-best-practices`
- Category: Accounting
- Author: Samip Poudel
- Read Time: 8 min read
- Featured: ✅

### 2. Business Growth Strategies for 2024
**URL**: `http://localhost:5174/insights/business-growth-strategies-2024`
- Category: Business
- Author: Rajesh Sharma
- Read Time: 10 min read
- Featured: ✅

### 3. Understanding Tax Planning in Nepal
**URL**: `http://localhost:5174/insights/tax-planning-nepal`
- Category: Tax
- Author: Priya Thapa
- Read Time: 7 min read
- Featured: ❌

### 4. Digital Transformation: A Guide for Nepali Businesses
**URL**: `http://localhost:5174/insights/digital-transformation-guide`
- Category: Technology
- Author: Anil Kumar
- Read Time: 9 min read
- Featured: ✅

## 🧪 API Testing

### Test API Endpoint:
```powershell
Invoke-WebRequest -Uri "http://localhost:8000/api/insights/accounting-best-practices/" -UseBasicParsing | Select-Object -ExpandProperty Content
```

**Expected Response**: JSON with full article data including title, content, author, etc.

### Test All Insights:
```powershell
Invoke-WebRequest -Uri "http://localhost:8000/api/insights/" -UseBasicParsing | Select-Object -ExpandProperty Content
```

**Expected Response**: JSON array with 4 insights

## 🎨 What to Look For

### ✅ Correct Display:
- Clean, readable typography
- Proper spacing between paragraphs
- Bold text formatting works
- Category badge shows correct color
- Author and date display correctly
- Share buttons are styled properly
- Responsive on mobile devices

### ✅ Functionality:
- Navigation works smoothly
- Share buttons open in new window
- Loading state shows briefly
- No console errors
- Images load (if uploaded)

## 🐛 Troubleshooting

### If Page Shows "Article Not Found":
1. Check the slug in URL matches database
2. Verify insight is published (`is_published=True`)
3. Check backend is running
4. Check API endpoint directly

### If Content Doesn't Format Properly:
1. Check content has double line breaks between paragraphs
2. Verify bold text uses `**text**` format
3. Check for any special characters

### If Images Don't Show:
1. Upload images via admin panel
2. Check media files are being served
3. Verify image URLs in API response

## 📸 Adding Images to Insights

### Via Admin Panel:
1. Go to: `http://localhost:8000/admin/`
2. Navigate to: **Insights**
3. Click on any insight to edit
4. Scroll to **Image** field
5. Click **Choose File**
6. Select an image (recommended: 1200x630px)
7. Click **Save**
8. Refresh the insight detail page
9. Image should now appear! ✅

### Recommended Image Sizes:
- **Width**: 1200px
- **Height**: 630px
- **Format**: JPG or PNG
- **Size**: Under 500KB for fast loading

## ✅ Success Criteria

Your insight detail pages are working correctly if:
- ✅ All 4 articles are accessible
- ✅ Content displays properly formatted
- ✅ Navigation works smoothly
- ✅ Share buttons function
- ✅ Responsive on all devices
- ✅ No console errors
- ✅ Loading states work
- ✅ 404 page shows for invalid slugs

## 🎉 Next Steps

### Add More Content:
1. Go to admin panel
2. Add new insights with rich content
3. Upload featured images
4. Publish and test

### Customize Styling:
1. Edit `src/InsightDetail.css`
2. Adjust colors, fonts, spacing
3. Add custom animations

### Add Features:
- Related articles section
- Comments system
- Reading progress bar
- Table of contents
- Print functionality

---

**Everything should be working now!** 🚀

Try it: `http://localhost:5174/insights` → Click "Read Full Article"
