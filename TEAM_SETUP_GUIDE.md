# Team Page Setup Guide

## ✅ Team Page is Now Dynamic!

The Team page now fetches data from the Django backend API.

## 📝 How to Add/Update Team Members

### Method 1: Via Admin Panel (Recommended)

1. **Go to Admin Panel**
   ```
   http://localhost:8000/admin/
   ```

2. **Login**
   - Username: `admin`
   - Password: `admin123`

3. **Navigate to Team Members**
   - Click on "Team Members" in the sidebar
   - Or go directly to: http://localhost:8000/admin/core/teammember/

4. **Add a New Team Member**
   - Click "Add Team Member" button (top right)
   - Fill in the details:
     - **Name**: Full name (e.g., "John Doe")
     - **Position**: Job title (e.g., "Senior Accountant")
     - **Bio**: Brief description (optional)
     - **Image**: Upload a photo (optional)
     - **Email**: Contact email
     - **Phone**: Contact number
     - **LinkedIn**: LinkedIn profile URL (optional)
     - **Order**: Display order (lower numbers appear first)
     - **Is Active**: Check to display on website
   - Click "Save"

5. **Edit Existing Member**
   - Click on the member's name in the list
   - Update any fields
   - Click "Save"

6. **Delete a Member**
   - Check the box next to the member
   - Select "Delete selected team members" from dropdown
   - Click "Go"

7. **View Changes**
   - Go to: http://localhost:5173/team
   - Refresh the page (Ctrl+R or F5)
   - Your changes should appear!

### Method 2: Via Django Shell

```bash
cd backend
.\venv\Scripts\activate
python manage.py shell
```

```python
from core.models import TeamMember

# Add a new team member
TeamMember.objects.create(
    name="Jane Smith",
    position="Marketing Director",
    bio="Expert in digital marketing with 10+ years experience",
    email="jane@proforma.com",
    phone="+977-984-1234567",
    linkedin="https://linkedin.com/in/janesmith",
    order=1,
    is_active=True
)

# Update existing member
member = TeamMember.objects.get(name="Jane Smith")
member.position = "Chief Marketing Officer"
member.save()

# Delete a member
member = TeamMember.objects.get(name="Jane Smith")
member.delete()

print("Team member operations completed!")
```

## 🔍 Testing the Integration

### 1. Check API Endpoint
Open in browser:
```
http://localhost:8000/api/team/
```
Should return JSON array of team members.

### 2. Add Test Data
In admin panel, add a test team member with all fields filled.

### 3. Verify on Frontend
- Go to: http://localhost:5173/team
- Hard refresh: Ctrl+Shift+R
- You should see the new member!

### 4. Check Browser Console
- Open Developer Tools (F12)
- Go to Console tab
- Look for any errors
- Check Network tab for API calls

## 📊 Data Flow

```
Admin Panel → Django Database → API Endpoint → React Frontend
     ↓              ↓                  ↓              ↓
  Add/Edit    TeamMember Model    /api/team/    Team.jsx
```

## 🎨 Image Upload

### Uploading Team Photos:

1. **Via Admin Panel**:
   - When adding/editing a team member
   - Click "Choose File" under Image field
   - Select an image (JPG, PNG, etc.)
   - Click "Save"

2. **Image Requirements**:
   - Recommended size: 400x400px or larger
   - Format: JPG, PNG, WEBP
   - Max size: 5MB (configurable in Django settings)

3. **Image URL**:
   - Images are stored in: `backend/media/team/`
   - Accessed via: `http://localhost:8000/media/team/filename.jpg`

## 🐛 Troubleshooting

### Team members not showing?

1. **Check API Response**:
   ```
   http://localhost:8000/api/team/
   ```
   - Should return array of team members
   - If empty, add data in admin panel

2. **Check "Is Active" Status**:
   - In admin panel, ensure "Is Active" is checked
   - Only active members are displayed

3. **Hard Refresh Browser**:
   - Press Ctrl+Shift+R
   - Clears cache and reloads

4. **Check Browser Console**:
   - F12 → Console tab
   - Look for errors
   - Check Network tab for failed requests

### Images not displaying?

1. **Check Image Upload**:
   - Verify image was uploaded in admin panel
   - Check `backend/media/team/` folder

2. **Check Image URL**:
   - Should be: `http://localhost:8000/media/team/filename.jpg`
   - Test URL directly in browser

3. **Check Django Media Settings**:
   - Verify `MEDIA_URL` and `MEDIA_ROOT` in settings.py
   - Ensure Django is serving media files

### Changes not appearing?

1. **Clear Browser Cache**:
   - Hard refresh: Ctrl+Shift+R
   - Or clear cache in browser settings

2. **Check Order Field**:
   - Lower order numbers appear first
   - Set order: 1, 2, 3, etc.

3. **Verify Backend is Running**:
   - Check: http://localhost:8000/admin/
   - Restart if needed

## 📝 Field Descriptions

| Field | Required | Description | Example |
|-------|----------|-------------|---------|
| Name | ✅ Yes | Full name | "John Doe" |
| Position | ✅ Yes | Job title | "Senior Accountant" |
| Bio | ❌ No | Brief description | "Expert in tax planning..." |
| Image | ❌ No | Profile photo | Upload JPG/PNG |
| Email | ❌ No | Contact email | "john@proforma.com" |
| Phone | ❌ No | Contact number | "+977-984-1234567" |
| LinkedIn | ❌ No | LinkedIn URL | "https://linkedin.com/in/johndoe" |
| Order | ✅ Yes | Display order | 1, 2, 3... |
| Is Active | ✅ Yes | Show on website | ✓ Checked |

## 🎯 Best Practices

1. **Use High-Quality Images**:
   - Professional headshots work best
   - Square aspect ratio (1:1)
   - Good lighting and clear background

2. **Keep Bios Concise**:
   - 2-3 sentences maximum
   - Highlight key expertise
   - Professional tone

3. **Set Proper Order**:
   - Leadership first (CEO, Directors)
   - Then department heads
   - Then team members

4. **Keep Information Updated**:
   - Update positions when roles change
   - Remove inactive members
   - Add new hires promptly

5. **Test After Changes**:
   - Always check frontend after updates
   - Verify images load correctly
   - Test on mobile devices

## 🚀 Next Steps

1. **Add Your Team**:
   - Go to admin panel
   - Add all current team members
   - Upload their photos

2. **Customize Display**:
   - Adjust order for proper hierarchy
   - Update bios for consistency
   - Ensure all contact info is correct

3. **Regular Updates**:
   - Add new team members as they join
   - Update positions when roles change
   - Keep photos current

## 📞 Need Help?

If you encounter issues:
1. Check this guide first
2. Review browser console for errors
3. Verify API endpoint returns data
4. Check Django admin panel for data

Your Team page is now fully dynamic! 🎉
