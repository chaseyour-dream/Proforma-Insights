# 🎨 Flexible Content Blocks Guide

## ✨ New Format

Insights now use a flexible content blocks system that supports:
- **Paragraphs** - Regular text content
- **Headings** - Section titles
- **Lists** - Bullet points with checkmark icons

## 📊 Content Blocks Structure

```json
[
  {
    "type": "paragraph",
    "content": "Your paragraph text here"
  },
  {
    "type": "heading",
    "content": "Your Heading Here"
  },
  {
    "type": "list",
    "content": ["Point 1", "Point 2", "Point 3"]
  }
]
```

## 📝 Adding Content in Admin

### Step 1: Go to Admin
- URL: `http://localhost:8000/admin/`
- Navigate to: **Insights** → **Add Insight**

### Step 2: Fill Basic Information
- **Title**: "Your Article Title"
- **Excerpt**: Short summary (2-3 sentences)
- **Category**: Accounting / Business / Tax / Technology
- **Author**: Your name
- **Read Time**: "X min read"
- **Published Date**: Select date
- **Is Published**: ✓
- **Is Featured**: ✓ (optional)
- **Image**: Upload featured image

### Step 3: Add Content Blocks (JSON)

In the **Content blocks** field, add your content in JSON format:

```json
[
  {
    "type": "paragraph",
    "content": "This is your opening paragraph. It will have a large drop cap on the first letter and special styling."
  },
  {
    "type": "heading",
    "content": "First Section Title"
  },
  {
    "type": "paragraph",
    "content": "Description of this section goes here."
  },
  {
    "type": "list",
    "content": [
      "First key point",
      "Second key point",
      "Third key point"
    ]
  },
  {
    "type": "heading",
    "content": "Second Section Title"
  },
  {
    "type": "paragraph",
    "content": "More content here."
  },
  {
    "type": "list",
    "content": [
      "Another point",
      "And another"
    ]
  },
  {
    "type": "heading",
    "content": "Conclusion"
  },
  {
    "type": "paragraph",
    "content": "Your closing thoughts and summary."
  }
]
```

## 🎯 Block Types Explained

### 1. Paragraph Block
```json
{
  "type": "paragraph",
  "content": "Your text content here. Can be multiple sentences."
}
```

**Renders as:**
- Regular paragraph text
- First paragraph gets drop cap (large first letter)
- Justified alignment
- Proper spacing

### 2. Heading Block
```json
{
  "type": "heading",
  "content": "Your Section Title"
}
```

**Renders as:**
- Large, bold heading in blue
- Gradient underline effect
- Proper spacing above and below

### 3. List Block
```json
{
  "type": "list",
  "content": [
    "First item in the list",
    "Second item",
    "Third item"
  ]
}
```

**Renders as:**
- Bullet points with checkmark icons (✓)
- Each item on a white card
- Hover effect (slides right)
- Blue checkmark icons

## 📋 Complete Example

```json
[
  {
    "type": "paragraph",
    "content": "As we navigate through 2024, businesses need to adapt and implement effective growth strategies to stay competitive. Success requires a combination of innovation, strategic planning, and execution excellence."
  },
  {
    "type": "heading",
    "content": "Digital Transformation"
  },
  {
    "type": "paragraph",
    "content": "Embracing digital technologies is no longer optional. From cloud computing to AI-powered analytics, digital tools can streamline operations and improve customer experience."
  },
  {
    "type": "list",
    "content": [
      "Cloud computing for scalability and flexibility",
      "AI-powered analytics for data-driven decisions",
      "Automation to improve efficiency",
      "Digital marketing to reach wider audiences"
    ]
  },
  {
    "type": "heading",
    "content": "Customer-Centric Approach"
  },
  {
    "type": "paragraph",
    "content": "Understanding and meeting customer needs should be at the heart of your growth strategy."
  },
  {
    "type": "list",
    "content": [
      "Personalize offerings and communications",
      "Build stronger customer relationships",
      "Improve customer retention rates"
    ]
  },
  {
    "type": "heading",
    "content": "Conclusion"
  },
  {
    "type": "paragraph",
    "content": "Sustainable business growth requires a combination of strategic planning, innovation, and execution. By implementing these strategies, your business can achieve long-term success."
  }
]
```

## ✅ JSON Format Rules

### Important:
- Use **double quotes** `"` not single quotes `'`
- Separate items with commas `,`
- Last item in array has NO comma
- Use square brackets `[]` for arrays
- Use curly braces `{}` for objects
- Each block must have `"type"` and `"content"`

### Valid Types:
- `"paragraph"` - Regular text
- `"heading"` - Section title
- `"list"` - Array of bullet points

## 🎨 Visual Result

### First Paragraph:
- ✅ Large drop cap (4x size, blue)
- ✅ Left border accent
- ✅ Larger font (1.3rem)

### Headings:
- ✅ Blue color
- ✅ Gradient underline
- ✅ Bold weight (700)
- ✅ Proper spacing

### Lists:
- ✅ Checkmark icons (✓)
- ✅ White cards for each item
- ✅ Hover effect (slides right)
- ✅ Shadow on hover

### Regular Paragraphs:
- ✅ Readable font size (1.1rem)
- ✅ Justified alignment
- ✅ Proper line height (1.8)
- ✅ Good spacing

## 🖼️ Adding Images

### Featured Image:
1. In admin, scroll to **Image** field
2. Click **Choose File**
3. Select image (recommended: 1200x630px)
4. Image will appear at top of article

### Image Not Showing?
- Check file is uploaded
- Verify image field is not empty
- Check media files are being served
- Hard refresh browser (Ctrl+Shift+R)

## 🔧 Troubleshooting

### JSON Parse Error:
```
Check for:
- Missing commas between items
- Single quotes instead of double quotes
- Missing brackets [] or {}
- Typo in "type" field
```

### Use JSON Validator:
- https://jsonlint.com/
- Paste your JSON
- Click "Validate"
- Fix errors shown

### Content Not Showing:
- Check "Is Published" is checked ✓
- Verify JSON format is correct
- Hard refresh browser (Ctrl+Shift+R)
- Check browser console for errors (F12)

## 📱 Responsive Design

- **Desktop**: Full styling with all effects
- **Tablet**: Adjusted sizes, maintained styling
- **Mobile**: Compact layout, touch-friendly

## 💡 Writing Tips

### Structure Your Article:
1. **Opening paragraph** - Hook the reader
2. **Multiple sections** - Break into digestible parts
3. **Use lists** - For key points and benefits
4. **Closing paragraph** - Summary and call to action

### Content Length:
- **Paragraphs**: 2-4 sentences
- **Headings**: 2-5 words
- **List items**: 5-15 words each
- **Total blocks**: 8-15 for good article

### Best Practices:
- Start with engaging opening
- Use headings to break up content
- Lists for multiple related points
- End with clear takeaway

## 🚀 Quick Start

1. **Admin**: `http://localhost:8000/admin/`
2. **Insights** → **Add Insight**
3. Fill title, excerpt, author, etc.
4. **Content blocks**: Paste JSON
5. **Upload image**
6. **Check "Is Published"**
7. **Save**
8. **View**: `http://localhost:5174/insights`

## 📊 Example Articles

2 sample articles created:
1. **Business Growth Strategies for 2024** (12 blocks)
2. **Accounting Best Practices** (9 blocks)

View them to see the format in action!

---

**Your content now has professional, flexible formatting!** 🎉

The JSON format gives you complete control over structure while maintaining beautiful styling!
