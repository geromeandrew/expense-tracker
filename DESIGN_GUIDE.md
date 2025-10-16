# 🎨 Design Guide - Expense Tracker

## Color Palette

### Primary Colors
- **Primary Purple**: `#8b5cf6` (rgb(139, 92, 246))
- **Primary Pink**: `#ec4899` (rgb(236, 72, 153))
- **Deep Purple**: `#764ba2` (rgb(118, 75, 162))
- **Light Purple**: `#667eea` (rgb(102, 126, 234))

### Gradients
```css
/* Main Gradient Background */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Light Gradient Background */
background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);

/* Button Gradient */
background: linear-gradient(to right, #8b5cf6, #ec4899);
```

### Category Colors
- **Food & Dining**: Orange (`#fb923c`) - Warm and appetizing
- **Transportation**: Blue (`#3b82f6`) - Movement and travel
- **Shopping**: Pink (`#ec4899`) - Fun and retail
- **Entertainment**: Purple (`#a855f7`) - Creative and leisure
- **Bills & Utilities**: Yellow (`#fbbf24`) - Important and attention-grabbing
- **Healthcare**: Red (`#ef4444`) - Medical and urgent
- **Education**: Green (`#10b981`) - Growth and learning
- **Travel**: Indigo (`#6366f1`) - Adventure and exploration
- **Other**: Gray (`#6b7280`) - Neutral and flexible

## Typography

### Font Families
- **Primary**: System font stack for optimal performance
- **Headings**: Bold weight (700)
- **Body**: Regular weight (400)
- **Captions**: Medium weight (500)

### Font Sizes
- **Hero Title**: 2.25rem (36px)
- **Page Title**: 1.5rem (24px)
- **Card Title**: 1.125rem (18px)
- **Body**: 0.875rem (14px)
- **Caption**: 0.75rem (12px)

## Spacing

### Padding
- **Small**: 0.5rem (8px)
- **Medium**: 1rem (16px)
- **Large**: 1.5rem (24px)
- **XLarge**: 2rem (32px)

### Gaps
- **Card Grid**: 1rem (16px)
- **List Items**: 0.75rem (12px)
- **Form Fields**: 1rem (16px)

## Border Radius
- **Small**: 0.375rem (6px)
- **Medium**: 0.5rem (8px)
- **Large**: 0.75rem (12px)
- **Full**: 9999px (circular)

## Shadows

### Card Shadows
```css
/* Default */
box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);

/* Hover */
box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.15);

/* Glass Effect */
box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
```

## Animations

### Keyframes

#### Fade In
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
/* Duration: 0.5s */
```

#### Slide Up
```css
@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
/* Duration: 0.5s */
```

#### Scale In
```css
@keyframes scaleIn {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
/* Duration: 0.3s */
```

#### Hover Lift
```css
.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.15);
}
/* Transition: 0.2s ease */
```

### Animation Delays
- **Staggered Cards**: 100ms increments
- **List Items**: 50ms increments
- **Background Elements**: 2s delay for secondary elements

## Glass-morphism Effect

```css
.glass-effect {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
```

## Component Styles

### Stat Cards
- **Background**: White with subtle gradient overlay
- **Icon Container**: Circular, primary color with 10% opacity
- **Hover Effect**: Lift with shadow
- **Animation**: Slide up with staggered delay

### Expense List Items
- **Background**: White card
- **Border**: None (shadow only)
- **Hover**: Lift effect
- **Category Badge**: Rounded full with category color
- **Amount**: Gradient text (purple to pink)

### Buttons
- **Primary**: Gradient background (purple to pink)
- **Secondary**: Outline with hover fill
- **Ghost**: Transparent with hover background
- **Size**: Medium (h-10), Small (h-9), Icon (h-10 w-10)

### Charts
- **Pie Chart Colors**: Array of 8 vibrant colors
- **Line Chart**: Purple stroke (#8b5cf6)
- **Grid**: Light gray (#e5e7eb)
- **Tooltips**: White background with shadow

## Responsive Breakpoints

```css
/* Mobile First */
- Base: 0px (mobile)
- sm: 640px (large mobile)
- md: 768px (tablet)
- lg: 1024px (desktop)
- xl: 1280px (large desktop)
- 2xl: 1536px (extra large)
```

## Layout Patterns

### Dashboard Grid
- **Mobile**: 1 column
- **Tablet**: 2 columns
- **Desktop**: 2-4 columns depending on section

### Card Layouts
- **Stats**: 4 columns on desktop, 2 on tablet, 1 on mobile
- **Charts**: 2 columns on desktop, 1 on mobile
- **Expense List**: Full width with max-height scroll

## Accessibility

### Color Contrast
- All text meets WCAG AA standards (4.5:1 ratio)
- Interactive elements have clear focus states
- Error states use both color and icons

### Focus States
- **Ring**: 2px solid primary color
- **Offset**: 2px
- **Visible**: Always visible on keyboard navigation

## Best Practices

1. **Consistency**: Use design tokens for all colors and spacing
2. **Performance**: Use CSS transforms for animations (GPU accelerated)
3. **Accessibility**: Always provide text alternatives and ARIA labels
4. **Responsiveness**: Test on multiple devices and screen sizes
5. **Loading States**: Show skeleton screens or spinners during data fetch
6. **Error States**: Provide clear, actionable error messages
7. **Empty States**: Guide users with helpful empty state messages

## Icon Usage

### Lucide React Icons
- **DollarSign**: Money and currency
- **TrendingUp**: Growth and increases
- **Receipt**: Transactions and expenses
- **BarChart3**: Analytics and data
- **Calendar**: Dates and time periods
- **Clock**: Time-based features
- **Plus**: Add actions
- **Pencil**: Edit actions
- **Trash2**: Delete actions
- **LogOut**: Sign out

### Icon Sizes
- **Small**: 16px (h-4 w-4)
- **Medium**: 20px (h-5 w-5)
- **Large**: 24px (h-6 w-6)
- **XLarge**: 32px (h-8 w-8)

---

**This design system ensures a cohesive, modern, and delightful user experience!** ✨
