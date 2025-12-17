# navidStore Visual Design & Layout Structure

## Layout Structure Diagram

```mermaid
graph TB
    A[App] --> B[MainLayout]
    B --> C[Header]
    B --> D[Main Content]
    B --> E[Footer]
    
    C --> C1[Logo]
    C --> C2[SearchBar]
    C --> C3[UserActions]
    C --> C4[Navigation]
    
    D --> D1[Hero Section]
    D --> D2[Categories Section]
    D --> D3[Featured Products]
    D --> D4[Special Offers]
    D --> D5[Brands Section]
    D --> D6[Newsletter]
    
    E --> E1[Footer Top]
    E --> E2[Footer Bottom]
    
    C4 --> C4A[Category Dropdown]
    C4 --> C4B[Mega Menu]
    
    D1 --> D1A[Hero Carousel]
    D1 --> D1B[CTA Buttons]
    
    D2 --> D2A[Category Grid]
    D2 --> D2B[Category Cards]
    
    D3 --> D3A[Product Grid]
    D3 --> D3B[Product Cards]
    
    D4 --> D4A[Discount Banners]
    D4 --> D4B[Countdown Timers]
```

## Responsive Layout Flow

```mermaid
graph LR
    A[Mobile < 768px] --> B[Tablet 768px-1024px]
    B --> C[Desktop > 1024px]
    
    A --> A1[Single Column]
    A --> A2[Hamburger Menu]
    A --> A3[Stacked Hero]
    A --> A4[2x2 Categories]
    
    B --> B1[Two Columns]
    B --> B2[Full Navigation]
    B --> B3[Side-by-side Hero]
    B --> B4[3x2 Categories]
    
    C --> C1[Four Columns]
    C --> C2[Mega Menu]
    C --> C3[Large Hero Carousel]
    C --> C4[4x2 Categories]
```

## Component Architecture Overview

```mermaid
graph TB
    subgraph "Layout Components"
        A[MainLayout]
        B[Header]
        C[Footer]
    end
    
    subgraph "Header Components"
        D[Logo]
        E[SearchBar]
        F[UserActions]
        G[Navigation]
    end
    
    subgraph "Content Components"
        H[HeroSection]
        I[CategorySection]
        J[ProductSection]
        K[OfferSection]
    end
    
    subgraph "UI Components"
        L[Button]
        M[ProductCard]
        N[CategoryCard]
        O[CountdownTimer]
    end
    
    A --> B
    A --> C
    B --> D
    B --> E
    B --> F
    B --> G
    H --> I
    I --> J
    J --> K
    M --> L
    N --> L
    O --> L
```

## Color Scheme Palette

```mermaid
graph TD
    A[Primary Colors] --> B[#2563eb - Primary Blue]
    A --> C[#1e40af - Primary Dark]
    A --> D[#dbeafe - Primary Light]
    
    E[Secondary Colors] --> F[#f97316 - Orange Accent]
    E --> G[#16a34a - Green Success]
    E --> H[#dc2626 - Red Warning]
    
    I[Neutral Colors] --> J[#f9fafb - Gray 50]
    I --> K[#f3f4f6 - Gray 100]
    I --> L[#6b7280 - Gray 500]
    I --> M[#111827 - Gray 900]
    
    N[Cultural Colors] --> O[#239f40 - Iran Green]
    N --> P[#da000a - Iran Red]
```

## Typography Hierarchy

```mermaid
graph TB
    A[Typography System] --> B[Font Family]
    A --> C[Font Weights]
    A --> D[Font Sizes]
    
    B --> B1['Vazirmatn', 'IRANSans', 'Tahoma', 'Arial']
    
    C --> C1[300 - Light]
    C --> C2[400 - Normal]
    C --> C3[500 - Medium]
    C --> C4[700 - Bold]
    
    D --> D1[12px - text-xs]
    D --> D2[14px - text-sm]
    D --> D3[16px - text-base]
    D --> D4[18px - text-lg]
    D --> D5[20px - text-xl]
    D --> D6[24px - text-2xl]
    D --> D7[30px - text-3xl]
    D --> D8[36px - text-4xl]
```

## Page Layout Specifications

### Desktop Layout (1200px+)
```
┌────────────────────────────────────────────────────────────────────────────┐
│                                HEADER (80px)                               │
│  [Logo] navidStore  [Search Bar - 600px width]  [User Actions]            │
│                                                                             │
│  Electronics │ Fashion │ Home & Kitchen │ Sports │ More                    │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                        HERO BANNER (400px)                                 │
│    🎯 Discover Amazing Products                                            │
│    ✨ Up to 50% Off Today                                                  │
│    [Shop Now] [Learn More]                                                │
│                                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                      CATEGORIES (200px)                                    │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐                      │
│  │📱 Tech   │ │👕 Fashion│ │🏠 Home   │ │⚽ Sports │                      │
│  │Electronics│ │Clothing │ │& Kitchen │ │Equipment │                      │
│  │[Explore] │ │[Explore] │ │[Explore] │ │[Explore] │                      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘                      │
│                                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                    FEATURED PRODUCTS (600px)                                │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                    │
│  │ Prod │ │ Prod │ │ Prod │ │ Prod │ │ Prod │ │ Prod │                    │
│  │ Card │ │ Card │ │ Card │ │ Card │ │ Card │ │ Card │                    │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘                    │
│                                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                      SPECIAL OFFERS (150px)                                │
│  ⏰ Flash Sale - 50% Off Electronics - 02:15:30                            │
│                                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                        BRANDS (120px)                                      │
│  [Brand1] [Brand2] [Brand3] [Brand4] [Brand5] [Brand6]                    │
│                                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│                                FOOTER (300px)                              │
│  Company │ Customer Service │ Quick Links │ Social Media                   │
│  About   │ Help Center     │ Categories  │ [Icons]                         │
│  Contact │ Returns         │ Brands      │                                 │
│  Careers │ Shipping        │ Gift Cards  │                                 │
├────────────────────────────────────────────────────────────────────────────┤
│                    Copyright © navidStore 2024                             │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile Layout (< 768px)
```
┌─────────────────────────┐
│     HEADER (60px)       │
│  [Logo]  [Search]  [☰]  │
├─────────────────────────┤
│                         │
│    HERO BANNER          │
│  🎯 Discover Products   │
│  ✨ 50% Off Today       │
│    [Shop Now]           │
│                         │
├─────────────────────────┤
│                         │
│   CATEGORIES            │
│  ┌──────┐ ┌──────┐      │
│  │ Tech │ │Fashion│      │
│  │📱    │ │👕     │      │
│  └──────┘ └──────┘      │
│  ┌──────┐ ┌──────┐      │
│  │ Home │ │Sports│      │
│  │🏠    │ │⚽     │      │
│  └──────┘ └──────┘      │
│                         │
├─────────────────────────┤
│                         │
│  FEATURED PRODUCTS      │
│  ┌──────────────────┐   │
│  │     Product      │   │
│  │      Card        │   │
│  └──────────────────┘   │
│  ┌──────────────────┐   │
│  │     Product      │   │
│  │      Card        │   │
│  └──────────────────┘   │
│                         │
├─────────────────────────┤
│                         │
│   SPECIAL OFFERS        │
│  ⏰ Flash Sale          │
│  50% Off - 02:15:30     │
│                         │
├─────────────────────────┤
│                         │
│      FOOTER             │
│  Company │ Service      │
│  About   │ Help         │
│  Contact │ Returns      │
│                         │
└─────────────────────────┘
```

## Grid System Specifications

### Desktop Grid (1200px)
- **Container Max Width**: 1200px
- **Grid Columns**: 12
- **Column Width**: 65px
- **Gutter**: 30px
- **Margins**: 60px (30px each side)

### Tablet Grid (768px - 1024px)
- **Container Max Width**: 100%
- **Grid Columns**: 8
- **Column Width**: 71px
- **Gutter**: 30px
- **Margins**: 40px (20px each side)

### Mobile Grid (< 768px)
- **Container Max Width**: 100%
- **Grid Columns**: 4
- **Column Width**: 61px
- **Gutter**: 20px
- **Margins**: 16px (8px each side)

## Component Spacing System

### Margin & Padding Scale
```css
/* Spacing Scale (8px base) */
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-10: 2.5rem;  /* 40px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-20: 5rem;    /* 80px */
--space-24: 6rem;    /* 96px */
```

### Section Spacing
- **Large Sections**: 80px (hero, main content)
- **Medium Sections**: 48px (categories, products)
- **Small Sections**: 24px (cards, components)
- **Component Padding**: 16px (cards, buttons)
- **Container Padding**: 24px (desktop), 16px (mobile)

## Interactive Elements

### Button Specifications
```
Primary Button:
- Background: #2563eb
- Hover: #1d4ed8
- Text: White
- Padding: 12px 24px
- Border Radius: 8px
- Font Weight: 500

Secondary Button:
- Background: #f3f4f6
- Hover: #e5e7eb
- Text: #374151
- Border: 1px solid #d1d5db
- Same padding and border radius

Icon Button:
- Background: transparent
- Hover: #f3f4f6
- Padding: 8px
- Border Radius: 50%
```

### Form Elements
```
Input Fields:
- Border: 1px solid #d1d5db
- Focus Border: 2px solid #2563eb
- Padding: 12px 16px
- Border Radius: 8px
- Font Size: 16px (prevents zoom on iOS)

Search Bar:
- Height: 44px
- Border: 1px solid #d1d5db
- Focus Ring: 2px solid #2563eb
- Placeholder: "جستجو در محصولات..."
```

## Animation & Transitions

### Hover Effects
```css
/* Card Hover */
.card-hover {
  transition: all 0.3s ease;
}
.card-hover:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

/* Button Hover */
.btn-hover {
  transition: all 0.2s ease;
}
.btn-hover:hover {
  transform: translateY(-1px);
}

/* Image Hover */
.image-hover {
  transition: transform 0.3s ease;
}
.image-hover:hover {
  transform: scale(1.05);
}
```

### Loading States
```css
/* Skeleton Loading */
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Spinner */
.spinner {
  border: 2px solid #f3f3f3;
  border-top: 2px solid #2563eb;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

## Accessibility Specifications

### Color Contrast Ratios
- **Normal Text**: Minimum 4.5:1 ratio
- **Large Text**: Minimum 3:1 ratio
- **Interactive Elements**: Minimum 3:1 ratio

### Focus Indicators
```css
/* Focus Ring */
.focus-ring:focus {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}

/* Custom Focus for Buttons */
.btn-focus:focus {
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.3);
}
```

### Screen Reader Support
```jsx
// Proper ARIA labels
<button aria-label="Add product to cart" aria-describedby="product-price">
  Add to Cart
</button>

<div role="banner" aria-label="Main header">
  {/* Header content */}
</div>

<nav role="navigation" aria-label="Main navigation">
  {/* Navigation items */}
</nav>

<main role="main" aria-label="Main content">
  {/* Main content */}
</main>
```

## RTL (Right-to-Left) Layout

### RTL Transformations
```css
/* Flex Direction */
[dir="rtl"] .flex-row-reverse {
  flex-direction: row-reverse;
}

/* Margin & Padding */
[dir="rtl"] .ml-2 {
  margin-left: 0;
  margin-right: 0.5rem;
}

[dir="rtl"] .mr-2 {
  margin-right: 0;
  margin-left: 0.5rem;
}

/* Text Alignment */
[dir="rtl"] .text-left {
  text-align: right;
}

[dir="rtl"] .text-right {
  text-align: left;
}

/* Border Radius */
[dir="rtl"] .rounded-l-lg {
  border-radius: 0 0.5rem 0.5rem 0;
}

[dir="rtl"] .rounded-r-lg {
  border-radius: 0.5rem 0 0 0.5rem;
}
```

### Icon Mirroring
```css
/* Icons that need mirroring in RTL */
[dir="rtl"] .icon-arrow-right {
  transform: scaleX(-1);
}

[dir="rtl"] .icon-chevron-right {
  transform: scaleX(-1);
}

/* Don't mirror these icons */
[dir="rtl"] .icon-star,
[dir="rtl"] .icon-heart,
[dir="rtl"] .icon-search {
  transform: none;
}
```

This visual design specification provides a comprehensive guide for implementing the navidStore e-commerce platform with proper responsive design, accessibility features, and cultural considerations for Persian-speaking users.