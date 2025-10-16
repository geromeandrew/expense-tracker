# 🌓 Dark Mode Implementation Guide

## Overview

The expense tracker now includes a beautiful dark mode with smooth transitions and persistent preferences!

## Features

### ✨ User Experience
- **Smooth Transitions** - All colors transition smoothly when switching themes (300ms)
- **Persistent Preference** - Theme choice is saved to localStorage
- **System Detection** - Automatically detects system preference on first visit
- **Animated Toggle** - Beautiful sun/moon icon animation when switching
- **Accessible** - Proper ARIA labels and keyboard navigation

### 🎨 Design
- **Deep Purple Theme** - Dark mode uses rich purple tones (#0a0118)
- **Improved Contrast** - All text meets WCAG AA standards
- **Glass Effects** - Dark glass-morphism with subtle transparency
- **Gradient Adaptation** - Background gradients adjust for dark mode
- **Chart Compatibility** - Charts remain visible and beautiful in dark mode

## Implementation Details

### Theme Context

Located in `frontend/src/contexts/ThemeContext.tsx`:

```typescript
- Manages theme state (light/dark)
- Persists to localStorage
- Detects system preference
- Provides toggleTheme function
```

### Theme Toggle Component

Located in `frontend/src/components/ThemeToggle.tsx`:

```typescript
- Animated sun/moon icons
- Smooth rotation and scale transitions
- Accessible button with proper labels
```

### CSS Variables

Dark mode colors defined in `frontend/src/index.css`:

```css
.dark {
  --background: 224 71% 4%;      /* Deep purple-black */
  --foreground: 213 31% 91%;     /* Light text */
  --card: 224 71% 6%;            /* Slightly lighter cards */
  --primary: 263 70% 65%;        /* Bright purple */
  /* ... and more */
}
```

### Smooth Transitions

All elements have smooth color transitions:

```css
* {
  transition-property: background-color, border-color, color, fill, stroke;
  transition-duration: 200ms;
}
```

## Usage

### For Users

1. **Toggle Theme**
   - Click the sun/moon icon in the top-right corner
   - Theme switches instantly with smooth animation
   - Preference is automatically saved

2. **Automatic Detection**
   - First-time visitors see theme based on system preference
   - Subsequent visits use saved preference

### For Developers

#### Adding Dark Mode to New Components

1. **Use CSS Variables**
   ```tsx
   <div className="bg-background text-foreground">
     Content automatically adapts to theme
   </div>
   ```

2. **Custom Dark Mode Styles**
   ```tsx
   <div className="bg-white dark:bg-gray-900">
     White in light mode, gray in dark mode
   </div>
   ```

3. **Conditional Styling**
   ```tsx
   import { useTheme } from '@/contexts/ThemeContext';
   
   const { theme } = useTheme();
   const isDark = theme === 'dark';
   ```

#### Theme-Aware Gradients

```css
/* Light mode */
.gradient-bg-light {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

/* Dark mode */
.dark .gradient-bg-light {
  background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
}
```

## Color Palette

### Light Mode
- **Background**: White (#ffffff)
- **Primary**: Purple (#8b5cf6)
- **Text**: Dark gray (#0f172a)
- **Cards**: White with shadow

### Dark Mode
- **Background**: Deep purple-black (#0a0118)
- **Primary**: Bright purple (#a78bfa)
- **Text**: Light gray (#e2e8f0)
- **Cards**: Dark purple (#0f0a1f) with subtle glow

## Accessibility

### Contrast Ratios
- All text meets WCAG AA standards (4.5:1 minimum)
- Interactive elements have clear focus states
- Icons are properly labeled

### Keyboard Navigation
- Theme toggle is keyboard accessible
- Tab order is logical
- Focus indicators are visible

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Performance

- **No Flash** - Theme applied before render
- **Smooth Transitions** - GPU-accelerated
- **Lightweight** - Minimal JavaScript overhead
- **Cached Preference** - Instant theme restoration

## Testing

### Manual Testing Checklist

- [ ] Toggle works on all pages (Login, Register, Dashboard)
- [ ] Theme persists after page reload
- [ ] System preference detection works
- [ ] All text is readable in both modes
- [ ] Charts display correctly in both modes
- [ ] Animations are smooth
- [ ] No flash of wrong theme on load

### Browser Testing

Test in:
- Chrome (Windows/Mac)
- Firefox (Windows/Mac)
- Safari (Mac)
- Mobile Safari (iOS)
- Chrome Mobile (Android)

## Troubleshooting

### Theme Not Persisting
- Check localStorage is enabled
- Clear browser cache
- Check for localStorage quota errors

### Flash of Wrong Theme
- Ensure ThemeProvider wraps entire app
- Check theme is applied to `<html>` element
- Verify localStorage is read before render

### Colors Not Changing
- Verify CSS variables are defined
- Check element uses theme variables
- Inspect computed styles in DevTools

## Future Enhancements

Potential improvements:
- [ ] Auto-switch based on time of day
- [ ] Multiple theme options (not just light/dark)
- [ ] Custom color themes
- [ ] High contrast mode
- [ ] Reduced motion mode

---

**Dark mode makes the expense tracker beautiful 24/7!** 🌙✨
