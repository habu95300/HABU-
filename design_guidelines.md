# Design Guidelines for HABU.COM.IN - AI Services Website

## Design Approach
**Reference-Based Approach**: Modern SaaS/Business Services aesthetic inspired by Zoho, Microsoft Business, and LinkedIn - professional, trustworthy, and conversion-focused. This is a business-class service website targeting local Indian businesses, requiring clear communication and credibility.

## Core Visual Identity

### Color Palette
- **Primary Blue**: Professional corporate blue for CTAs, links, and accents
- **White**: Clean backgrounds and content areas
- **Black**: Typography and high-contrast elements
- **Supporting**: Light gray for borders/dividers, subtle blue tints for sections

### Typography System
- **Headings**: Bold, clear sans-serif (Inter, SF Pro, or system)
  - H1: 2.5rem (mobile) to 4rem (desktop) - Hero headlines
  - H2: 2rem (mobile) to 3rem (desktop) - Section headers
  - H3: 1.5rem to 2rem - Subsections
- **Body**: 1rem (16px) with 1.6 line-height for readability
- **Language**: Support both English and Devanagari (Hindi) characters with proper font fallbacks

### Spacing System
Use Tailwind units: **4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Sections: py-16 to py-24
- Cards/Components: p-6 to p-8
- Grid gaps: gap-6 to gap-8
- Buttons: px-6 py-3

## Layout Architecture

### Home Page Structure
1. **Hero Section** (80vh):
   - AI-generated professional image (Indian office/tech setting)
   - Overlay with blurred background behind headline
   - Tagline: "Smart AI Services for Every Local Business – By Prakash (26)"
   - 2-3 line subheading in Hinglish
   - Dual CTAs: "Get Quote" (primary blue) + "Book Free Call" (outlined)

2. **Services Preview Grid** (3 columns desktop, 1 mobile):
   - SVG icons (blue) with service name + 2-line summary
   - Hover: subtle lift effect (4px translate)

3. **Why Choose Us** Section:
   - 2-column layout (image left, bullets right)
   - 3-5 benefit points with checkmark icons

4. **Pricing Preview**:
   - 3-card comparison (Basic/Standard/Premium)
   - Highlight middle card with blue border

5. **Testimonials**:
   - 3-column cards with quotes, names, business type
   - Star ratings, subtle shadows

6. **Contact Form**:
   - Single column, clean inputs with blue focus states
   - Integrated with WhatsApp CTA

### Service Pages (8 individual pages)
- Hero banner (60vh) with service-specific AI image
- Features grid (2x2 or 3 columns)
- Pricing CTA card
- Related services links

### About Prakash Page
- Professional photo (AI-generated or placeholder)
- Clean 2-column layout (photo left, bio right)
- Skills/expertise badges
- Contact card with direct WhatsApp/Email buttons

### Pricing Page
- 4-column comparison table (responsive to stacked cards on mobile)
- Feature checkmarks/crosses
- Prominent CTAs on each plan
- FAQ accordion below table

### Admin Panel
- Clean dashboard UI inspired by Notion/Linear
- Sidebar navigation (collapsible on mobile)
- WYSIWYG editor area with toolbar
- Settings organized in tabs

## Component Library

### Buttons
- **Primary**: Solid blue background, white text, rounded-lg, px-6 py-3
- **Secondary**: Blue border, blue text, hover fills blue
- **Ghost**: Transparent, blue text, subtle hover background
- Blurred background when over images

### Cards
- White background, rounded-xl, subtle shadow
- Hover: lift with deeper shadow (transition 300ms)
- Padding: p-6 to p-8

### Forms
- Input fields: border-2, rounded-lg, focus:border-blue
- Labels: text-sm, font-medium, mb-2
- Error states: red border + helper text

### Navigation
- Sticky header, white background, shadow on scroll
- Logo left, menu center, CTA right
- Mobile: hamburger menu with slide-in drawer

### WhatsApp Floating Button
- Fixed bottom-right (bottom-6 right-6)
- Green circular button (60px diameter)
- WhatsApp icon, subtle pulse animation
- Link: `https://wa.me/7877609190?text=Hello%20Prakash...`

## Images & Assets

### Required Images
1. **Hero Image**: Professional AI/office workspace setting with Indian context
2. **About Photo**: Professional headshot/portrait (AI-generated placeholder)
3. **Service Icons**: 8 SVG icons (automation, Excel, Zoho, data, training, dashboard, content, processing)
4. **Decorative**: Abstract tech patterns, data visualization graphics

All images: webp format with png fallback, lazy-loaded, max 1200px width

## Animations
- Minimal, purposeful only
- Hero fade-in on load
- Scroll-triggered fade-up for sections (intersection observer)
- Button hover: subtle scale (1.02) and shadow
- No parallax, no heavy effects

## Responsive Breakpoints
- Mobile: < 640px (single column, stacked cards)
- Tablet: 640-1024px (2 columns)
- Desktop: > 1024px (3-4 columns, full layout)

## Accessibility
- WCAG AA contrast ratios
- Focus visible states (blue outline)
- Alt text for all images in Hinglish
- Semantic HTML (nav, main, section, article)
- Form labels and ARIA where needed

## Hinglish Content Style
- Conversational, friendly yet professional
- Example: "Hum aapke office ka AI partner – fast, affordable aur reliable"
- Mix Hindi words naturally with English tech terms
- Keep paragraphs short (2-3 lines max)

## SEO Elements
- Each page: unique meta title (50-60 chars) + description (150-160 chars)
- H1 once per page, H2-H6 hierarchical
- Open Graph images (1200x630)
- JSON-LD Organization schema

This design creates a trustworthy, professional business presence while maintaining approachability for local Indian businesses through Hinglish content and clear value communication.