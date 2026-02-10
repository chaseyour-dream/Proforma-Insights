# Animated Floating Keywords - Hero Section

## Overview
Added animated floating keywords around the split hero section on the homepage, similar to modern tech websites. Keywords appear in transparent boxes with black borders and animated cursor pointers.

## Implementation

### Component Updated
**File**: `src/components/NewHeroSection.jsx`

### Features Added

#### 1. Floating Keywords
- **IT Side (Left)**: 4 keywords
  - "Innovation" (top-left)
  - "Technology" (top-right)
  - "Digital Marketing" (bottom-left)
  - "Mobile Application" (bottom-left-2)

- **Accounting Side (Right)**: 3 keywords
  - "Services" (top-center)
  - "Transformation" (bottom-right)
  - "Computing" (bottom-right-2)

#### 2. Visual Design
- **Box Style**:
  - Transparent background with blur effect
  - Black border (1px solid)
  - Rounded corners (8px)
  - Subtle shadow
  - Glassmorphism effect

- **Cursor Icon**:
  - Blue pointer icon (MousePointer2 from lucide-react)
  - Positioned below each keyword box
  - Animated bounce effect

#### 3. Animations

**Float Animation** (3s infinite):
```css
0%, 100% → translateY(0px)
50% → translateY(-15px)
```

**Cursor Bounce** (1s infinite):
```css
0%, 100% → translateY(0px) rotate(-15deg)
50% → translateY(-5px) rotate(-15deg)
```

**Staggered Delays**:
- Each keyword has different animation delay (0s, 0.3s, 0.5s, 0.8s, 1s, 1.3s, 1.5s)
- Creates natural, flowing movement

#### 4. Interactive Effects
- **Hover State**:
  - Background becomes more opaque
  - Border changes to blue
  - Slight scale increase (1.05)
  - Enhanced shadow with blue glow

#### 5. Responsive Design
- **Desktop (>1200px)**: Full size, all keywords visible
- **Tablet (768px-1200px)**: Smaller size, adjusted positions
- **Mobile (<768px)**: Keywords hidden for cleaner mobile experience

## Code Structure

### JSX Structure
```jsx
<div className="floating-keyword {position}">
  <div className="keyword-box">
    {keyword.text}
  </div>
  <MousePointer2 className="keyword-cursor" size={16} />
</div>
```

### Keyword Data
```javascript
const itKeywords = [
  { text: 'Innovation', position: 'top-left' },
  { text: 'Technology', position: 'top-right' },
  { text: 'Digital Marketing', position: 'bottom-left' },
  { text: 'Mobile Application', position: 'bottom-left-2' }
];

const accountingKeywords = [
  { text: 'Services', position: 'top-center' },
  { text: 'Transformation', position: 'bottom-right' },
  { text: 'Computing', position: 'bottom-right-2' }
];
```

## CSS Classes

### Main Classes
- `.floating-keyword` - Container for keyword + cursor
- `.keyword-box` - Transparent box with text
- `.keyword-cursor` - Animated cursor icon

### Position Classes
- `.top-left` - Top left corner
- `.top-right` - Top right corner
- `.top-center` - Top center
- `.bottom-left` - Bottom left
- `.bottom-left-2` - Bottom left (lower)
- `.bottom-right` - Bottom right
- `.bottom-right-2` - Bottom right (lower)

## Customization

### Adding More Keywords

1. **Update Component**:
```javascript
const itKeywords = [
  // ... existing keywords
  { text: 'New Keyword', position: 'custom-position' }
];
```

2. **Add CSS Position**:
```css
.floating-keyword.custom-position {
  top: 30%;
  left: 20%;
  animation-delay: 2s;
}
```

### Changing Animation Speed

**Float Speed**:
```css
animation: floatKeyword 3s ease-in-out infinite;
/* Change 3s to desired duration */
```

**Cursor Bounce Speed**:
```css
animation: cursorBounce 1s ease-in-out infinite;
/* Change 1s to desired duration */
```

### Changing Colors

**Box Border**:
```css
border: 1px solid rgba(0, 0, 0, 0.3);
/* Change to any color */
```

**Cursor Color**:
```css
.keyword-cursor {
  color: #3b82f6; /* Blue */
}
```

**Hover Border**:
```css
border-color: #3b82f6; /* Blue on hover */
```

## Visual Effect

The keywords create a dynamic, modern feel:
- ✅ Gentle floating motion
- ✅ Staggered animations prevent synchronization
- ✅ Cursor pointers add interactivity cue
- ✅ Glassmorphism effect looks professional
- ✅ Hover effects encourage exploration

## Browser Compatibility

- ✅ Chrome/Edge (full support)
- ✅ Firefox (full support)
- ✅ Safari (full support with backdrop-filter)
- ✅ Mobile browsers (hidden on small screens)

## Performance

- Lightweight animations (CSS only)
- No JavaScript animation loops
- GPU-accelerated transforms
- Minimal impact on page load

## Files Modified

1. `src/components/NewHeroSection.jsx` - Added keyword components
2. `src/App.css` - Added keyword styles and animations

## Testing

1. Navigate to homepage
2. Observe floating keywords around hero section
3. Hover over keywords to see interactive effects
4. Resize browser to test responsive behavior
5. Check mobile view (keywords should be hidden)

## Future Enhancements

Possible additions:
- Dynamic keywords from database
- Different keywords per page load
- Click actions on keywords
- More elaborate cursor animations
- Particle effects on hover
- Color variations per keyword category
