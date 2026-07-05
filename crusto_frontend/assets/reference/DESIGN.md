---
name: Crusto Premium
colors:
  surface: '#f7f9ff'
  surface-dim: '#d7dadf'
  surface-bright: '#f7f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4f9'
  surface-container: '#ebeef3'
  surface-container-high: '#e5e8ee'
  surface-container-highest: '#e0e3e8'
  on-surface: '#181c20'
  on-surface-variant: '#5d3f3d'
  inverse-surface: '#2d3135'
  inverse-on-surface: '#eef1f6'
  outline: '#926e6c'
  outline-variant: '#e7bcba'
  surface-tint: '#bf0022'
  primary: '#ac001e'
  on-primary: '#ffffff'
  primary-container: '#d90429'
  on-primary-container: '#ffeae8'
  inverse-primary: '#ffb3af'
  secondary: '#7d5800'
  on-secondary: '#ffffff'
  secondary-container: '#ffb702'
  on-secondary-container: '#6b4b00'
  tertiary: '#54544e'
  on-tertiary: '#ffffff'
  tertiary-container: '#6c6c66'
  on-tertiary-container: '#f0eee7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad7'
  primary-fixed-dim: '#ffb3af'
  on-primary-fixed: '#410005'
  on-primary-fixed-variant: '#930018'
  secondary-fixed: '#ffdea9'
  secondary-fixed-dim: '#ffba27'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5e4100'
  tertiary-fixed: '#e4e3db'
  tertiary-fixed-dim: '#c8c7bf'
  on-tertiary-fixed: '#1b1c17'
  on-tertiary-fixed-variant: '#474742'
  background: '#f7f9ff'
  on-background: '#181c20'
  surface-variant: '#e0e3e8'
typography:
  headline-xl:
    fontFamily: Poppins
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Poppins
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Poppins
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Poppins
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  unit: 8px
---

## Brand & Style

The design system is engineered to evoke an immediate appetite through a blend of high-energy color and sophisticated, modern layouts. It balances the warmth of a traditional pizzeria with the precision of a high-end SaaS product.

The style is **Modern/Corporate-Minimalist** with a **Glassmorphic** layer for navigation and floating elements. It prioritizes clarity and whitespace to allow vibrant food photography to serve as the primary visual driver. The interface should feel professional and established, yet approachable and fresh.

- **Minimalism:** Used in the layout structure to prevent the high-energy palette from becoming overwhelming.
- **Glassmorphism:** Applied to navigation bars and overlays to provide a sense of depth and modernity.
- **Tactile Softness:** Elements use generous rounding and soft shadows to mimic the organic shapes of artisanal dough.

## Colors

The palette is anchored by a high-chroma Primary Red to stimulate appetite and urgency. This is balanced by a warm Golden Yellow used sparingly for secondary actions and highlights. 

- **Primary (#D90429):** Main brand touchpoints, primary buttons, and critical UI states.
- **Accent (#FFB703):** Ratings, special offers, and secondary highlights.
- **Background Tiers:** The base layer is **Off-white (#F8F9FA)**, with **Light Cream (#FFFDF5)** used for container backgrounds and card surfaces to add warmth and a "flour-dusted" premium feel.
- **Text (#212529):** Used for all primary communication to ensure maximum accessibility and a grounded, professional contrast.

## Typography

This design system utilizes a high-contrast typographic pair. **Poppins** provides a geometric, authoritative presence for headings, suggesting the structural integrity of the "Perfect Crust." **Inter** provides a highly legible, systematic foundation for menus, descriptions, and functional UI elements.

- **Headlines:** Use Bold (700) or SemiBold (600) weights. Keep tracking slightly tight (-0.02em) on larger sizes for a more "designed" editorial feel.
- **Body Text:** Always utilize the Regular (400) weight of Inter for maximum readability.
- **Labels:** Use Medium or SemiBold with slight letter spacing and uppercase styling for small metadata or category labels.

## Layout & Spacing

The design system employs a **12-column fluid grid** for desktop and a **4-column grid** for mobile devices. It follows an 8px spatial rhythm to ensure consistent alignment.

- **Margins:** Large 64px margins on desktop create a "boutique" feel. Mobile margins are tightened to 20px to maximize real estate for product imagery.
- **Vertical Spacing:** Use generous padding (64px - 128px) between major sections to emphasize a premium, non-cluttered experience.
- **Grids:** Product lists (Pizza Menu) should utilize a 3-column layout on desktop to allow for large, appetizing product thumbnails.

## Elevation & Depth

Hierarchy is established through **Ambient Shadows** and **Glassmorphism**.

- **Surfaces:** Use the Light Cream color for cards to separate them from the Off-white background.
- **Shadows:** Cards and floating action buttons use a soft, multi-layered shadow (0px 10px 30px rgba(33, 37, 41, 0.05)). The shadow should feel airy and diffused, never harsh.
- **Glassmorphism:** The sticky header and navigation bars use a backdrop-blur (12px) with a semi-transparent white fill (rgba(255, 255, 255, 0.8)) and a subtle 1px border.

## Shapes

The shape language is defined by significant rounding to feel modern and friendly. 

- **Primary Radius:** 16px (1rem) for standard components like buttons and input fields.
- **Container Radius:** 24px (1.5rem) for large cards, product images, and modals.
- **Buttons:** While using the `rounded-lg` (1rem) standard, the primary CTA can occasionally use a pill-shape for higher visual distinction in marketing sections.

## Components

### Buttons
- **Primary:** Solid Primary Red background, White text. No border. 16px radius.
- **Secondary:** Transparent background with a 2px Primary Red border. 16px radius.
- **Ghost:** Transparent background with Deep Charcoal text, used for less critical actions.

### Cards (Product/Pizza)
- **Style:** Light Cream surface, 24px radius, soft ambient shadow.
- **Imagery:** Full-width top-aligned images with a slight zoom-on-hover effect.
- **Content:** Title in Poppins Bold, price in Primary Red for visibility.

### Navigation
- **Sticky Header:** Glassmorphic background, 1px subtle border at the bottom.
- **Active State:** Underline in Primary Red or the text itself switches to Primary Red.

### Inputs
- **Style:** F8F9FA background, 1px border (#DEE2E6). 16px radius.
- **Focus State:** 2px border in Primary Red with a subtle outer glow.

### Chips & Badges
- **Style:** Small, 100px radius (pill), Primary Red or Golden Yellow background (low opacity) with high-contrast text for categories like "Vegetarian" or "Spicy."