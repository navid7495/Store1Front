# navidStore Brand Guide

## Brand Identity Overview

navidStore is a modern e-commerce platform designed specifically for Persian-speaking users, incorporating cultural elements, contemporary design principles, and accessibility standards.

## Color Palette

### Primary Brand Colors
- **navid-blue**: #4f46e5 (Primary brand color)
- **navid-indigo**: #6366f1 (Secondary brand color)
- **navid-purple**: #a855f7 (Accent color)

### Warm Palette
- **navid-gold**: #d4af37 (Premium/featured elements)
- **navid-amber**: #f59e0b (CTAs and highlights)
- **navid-orange**: #ea580c (Promotional elements)

### Cultural Colors
- **iran-green**: #239f40 (Trust and cultural significance)
- **iran-red**: #da000a (Cultural heritage)
- **persian-blue**: #1e40af (Traditional Persian blue)
- **persian-teal**: #0d9488 (Modern Persian accent)

### Accent Colors
- **navid-coral**: #ff6b6b (User engagement)
- **navid-pink**: #ec4899 (Premium features)

## Typography

### Font Stack
```css
font-family: 'Vazirmatn', 'IRANSans', 'Tahoma', 'Arial', sans-serif;
```

### Typography Classes
- `.text-brand`: Gradient text from navid-blue to navid-purple
- `.text-persian-gradient`: Gradient text from gold to orange
- `.heading-persian`: Enhanced heading with brand gradient and shadow
- `.persian-numerals`: Persian number formatting

### Font Weights
- Light: 300
- Normal: 400
- Medium: 500
- Semibold: 600
- Bold: 700
- Extra Bold: 800

## Components

### Logo
**Location**: `src/components/Header/Logo.jsx`

**Features**:
- Custom icon with shopping bag and star
- Gradient backgrounds with gold/amber/orange
- Text with brand gradient (blue to purple)
- Multiple size variants: small, medium, large
- Layout variants: full, icon-only, text-only

**Usage**:
```jsx
<Logo size="medium" variant="full" />
```

### Buttons
**Location**: `src/components/UI/Button.jsx`

**Variants**:
- `primary`: Blue to indigo gradient
- `secondary`: White with blue border
- `accent`: Amber to orange gradient
- `outline`: Blue border with hover fill
- `danger`: Red gradient
- `success`: Green gradient
- `ghost`: Text-only with hover
- `cultural`: Iran green to Persian teal gradient

**Sizes**: small, medium, large, xl

**Usage**:
```jsx
<Button variant="primary" size="medium" icon={ShoppingCart}>
  Add to Cart
</Button>
```

### Cards
**Location**: `src/components/Brand/BrandCard.jsx`

**Variants**:
- `default`: Standard card with shadow
- `elevated`: Enhanced card with glass effect
- `glass`: Transparent glass morphism
- `cultural`: Cultural gradient background
- `warm`: Warm gradient background

**Usage**:
```jsx
<BrandCard variant="elevated" padding="medium" shadow="large">
  Content here
</BrandCard>
```

### Brand Elements

#### BrandPattern
Background patterns for sections:
- `dots`: Dot pattern
- `grid`: Grid pattern
- `waves`: Wave gradient
- `persian`: Persian pattern
- `cultural`: Cultural gradient
- `warm`: Warm gradient

#### BrandDivider
Decorative dividers with Persian elements:
- `star`: Star icon divider
- `heart`: Heart icon divider
- `flower`: Flower icon divider
- `line`: Gradient line divider

#### BrandBadge
Status and feature badges:
- `star`: Star rating badges
- `crown`: Premium badges
- `gift`: Gift/promotion badges
- `sparkles`: Special feature badges

#### ThemeToggle
Dark/light mode switcher with brand styling

## Visual Elements

### Shadows
- `shadow-navid-sm`: Subtle brand shadow
- `shadow-navid`: Standard brand shadow
- `shadow-navid-md`: Medium brand shadow
- `shadow-navid-lg`: Large brand shadow

### Gradients
- `bg-brand-gradient`: Blue to purple gradient
- `bg-warm-gradient`: Gold to orange gradient
- `bg-cultural-gradient`: Iran green to Persian teal gradient

### Patterns
- `.pattern-dots`: Dot background pattern
- `.pattern-grid`: Grid background pattern
- `.bg-persian-pattern`: Persian cultural pattern

## Animations

### Custom Animations
- `animate-fade-in`: Fade in animation
- `animate-fade-in-up`: Fade in with upward motion
- `animate-slide-in-right`: Slide in from right
- `animate-bounce-subtle`: Subtle bounce effect
- `animate-float`: Floating effect

### Performance Classes
- `.will-change-transform`: Optimizes transform animations
- `.gpu-accelerated`: Enables hardware acceleration

## Accessibility

### Focus States
All interactive elements include proper focus indicators:
```css
*:focus-visible {
  outline: 2px solid var(--navid-blue);
  outline-offset: 2px;
  border-radius: 4px;
}
```

### Color Contrast
- All text meets WCAG 2.1 AA standards
- Interactive elements maintain 3:1 contrast ratio
- Dark mode support with proper contrast ratios

### Persian Support
- RTL text direction support
- Persian number formatting
- Cultural color psychology implementation
- Persian-optimized font rendering

## Responsive Design

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
- Large Desktop: > 1280px

### Brand Consistency
- Logo scales appropriately across all devices
- Color palette remains consistent
- Typography maintains readability
- Visual hierarchy adapts to screen size

## Usage Guidelines

### Do's
- Use brand colors for CTAs and important elements
- Maintain consistent spacing using design system
- Include Persian cultural elements respectfully
- Ensure accessibility compliance
- Use proper gradient combinations

### Don'ts
- Don't use more than 3 brand colors in a single section
- Don't override brand shadows with generic ones
- Don't ignore RTL layout requirements
- Don't use non-brand colors for primary actions
- Don't forget dark mode considerations

## Cultural Considerations

### Persian Design Elements
- Traditional Persian patterns and motifs
- Cultural color associations (green for trust, blue for stability)
- Persian typography optimization
- RTL layout support
- Cultural imagery and metaphors

### Trust Indicators
- Iran green for security and trust
- Professional blue tones
- Cultural symbols for local relevance
- Persian language optimization

## Performance

### Optimization
- Hardware-accelerated animations
- CSS custom properties for theming
- Optimized font loading strategies
- Efficient gradient implementations
- Proper image optimization guidelines

### Best Practices
- Use `will-change` for animated elements
- Implement proper loading states
- Optimize for Core Web Vitals
- Consider mobile performance
- Use appropriate image formats

## Implementation Notes

### Theme System
The brand uses CSS custom properties for theming:
```css
:root {
  --navid-blue: #4f46e5;
  --navid-gold: #d4af37;
  /* ... more variables */
}
```

### Component Structure
All brand components follow consistent patterns:
- Consistent prop naming
- TypeScript support ready
- Accessibility compliance
- Performance optimization
- Persian/RTL support

## Future Enhancements

### Planned Features
- Advanced animation library
- More Persian cultural elements
- Enhanced dark mode
- Additional gradient combinations
- Extended component library

### Maintenance
- Regular color contrast audits
- Performance monitoring
- Accessibility testing
- Cultural sensitivity reviews
- User feedback integration

---

This brand guide serves as the definitive reference for implementing the navidStore brand identity across all digital touchpoints. Regular updates ensure alignment with evolving design trends and user needs.