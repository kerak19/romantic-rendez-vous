# Planning Guide

A single-page romantic invitation card in Polish that opens to reveal a special date invitation with a playful but mature aesthetic.

**Experience Qualities**:
1. **Intimate** - Creates a personal, warm feeling appropriate for a romantic gesture between partners
2. **Delightful** - Subtle animations and interactions that bring joy without overwhelming
3. **Elegant** - Modern, refined design that feels mature and thoughtful, not kitschy

**Complexity Level**: Micro Tool (single-purpose application)
This is a focused, single-interaction app with one clear purpose: present a closed card that opens to reveal romantic invitation content.

## Essential Features

### Card Close/Open State
- **Functionality**: Toggle between closed and open card states
- **Purpose**: Create anticipation and a delightful reveal moment for the invitation
- **Trigger**: User clicks anywhere on the closed card
- **Progression**: Closed card with teaser text → User clicks → Smooth flip/open animation → Revealed invitation content with details
- **Success criteria**: Animation feels smooth and natural; transition completes in 400-600ms; content is fully readable when open

### Floating Hearts Animation
- **Functionality**: Subtle, slow-rising heart particles in the background
- **Purpose**: Add romantic ambiance without being distracting or overly sweet
- **Trigger**: Auto-plays on page load, continuous loop
- **Progression**: Small hearts slowly drift upward from bottom → fade out near top → regenerate at random intervals
- **Success criteria**: Hearts are barely noticeable (low opacity, slow speed); max 3-4 visible at once; doesn't distract from main content

### Invitation Content Display
- **Functionality**: Shows five romantic date activities with optional stock images
- **Purpose**: Present the actual invitation details in an organized, appealing way
- **Trigger**: Displays when card is in open state
- **Progression**: Card opens → Title appears → List items fade in sequentially → Images load
- **Success criteria**: All text is readable; images enhance but don't overwhelm; layout works on mobile

## Edge Case Handling

- **Rapid Clicking**: Debounce the card toggle to prevent animation glitches during rapid clicks
- **Slow Network**: Show text content immediately; load images progressively with placeholders
- **Long Text**: Ensure content scrolls gracefully if translations make text longer than expected
- **No Images**: Graceful fallback if stock images fail to load; content remains readable

## Design Direction

The design should evoke warmth, intimacy, and quiet romance—like a handwritten note left on a pillow. It should feel grown-up and tasteful, using subtle playfulness (the opening animation, the rare floating hearts) rather than juvenile effects. The Polish text should feel natural and sincere.

## Color Selection

A warm, romantic palette that feels modern and sophisticated, not overly sweet or pastel.

- **Primary Color**: Deep rose `oklch(0.55 0.15 10)` - Communicates romance and warmth without being juvenile; used for key text and accents
- **Secondary Colors**: 
  - Soft peach background `oklch(0.96 0.02 45)` - Gentle, warm canvas that doesn't compete with content
  - Warm cream for card `oklch(0.98 0.01 60)` - Creates subtle depth and elegance
- **Accent Color**: Terracotta `oklch(0.65 0.12 35)` - For interactive elements and CTAs; warm and inviting
- **Foreground/Background Pairings**:
  - Primary text on cream card (Deep charcoal `oklch(0.25 0 0)` on `oklch(0.98 0.01 60)`) - Ratio 12.5:1 ✓
  - Accent on peach background (`oklch(0.65 0.12 35)` on `oklch(0.96 0.02 45)`) - Ratio 4.9:1 ✓
  - Primary rose on cream (`oklch(0.55 0.15 10)` on `oklch(0.98 0.01 60)`) - Ratio 5.2:1 ✓

## Font Selection

Typography should feel contemporary and romantic—elegant sans-serif for body with a touch of personality in the heading.

- **Typographic Hierarchy**:
  - H1 (Closed card title): Playfair Display/32px/normal letter spacing/semibold - Elegant serif for romantic touch
  - H2 (Open card title): Playfair Display/28px/normal letter spacing/semibold - Maintains hierarchy
  - Subtitle (CTA): DM Sans/14px/wide letter spacing/normal - Clean, modern sans
  - Body (List items): DM Sans/16px/normal letter spacing/normal - Highly readable
  - Small text: DM Sans/14px/normal letter spacing/light - Supporting details

## Animations

Animations should enhance the romantic, intimate feeling with smooth, gentle movements that feel crafted, not generic.

- **Card Open**: 600ms spring-style flip on Y-axis with subtle scale (0.95→1); feels like opening a physical card
- **Hearts**: Very slow drift (20-30s to cross viewport); opacity 0.1-0.2; appear every 8-12 seconds; max 3 visible
- **Content Reveal**: Staggered fade-in of list items (100ms delay between each); feels intentional and allows reading
- **Hover States**: Subtle scale (1.02) on card when closed; 200ms ease-out; invites interaction

## Component Selection

- **Components**: 
  - Card (customized with flip animation and cursor-pointer)
  - Button (subtle, for potential "close" or "accept" actions if needed)
  - No Dialog/Modal (everything happens inline)
- **Customizations**: 
  - Custom FlippingCard component with front/back states
  - FloatingHearts component using framer-motion for particle system
  - InvitationContent component with staggered reveal
- **States**: 
  - Card: closed (default), open (after click), hover (subtle lift)
  - Images: loading (skeleton), loaded (fade-in)
- **Icon Selection**: 
  - Heart icon (Phosphor) for floating hearts - simple, recognizable
  - Optional: Envelope or Seal icon for closed state - adds anticipation
- **Spacing**: 
  - Generous padding (px-8 py-10) on card interior for breathing room
  - gap-6 between list items for clear separation
  - gap-3 within list items (icon + text)
- **Mobile**: 
  - Card expands to near full viewport (mx-4) on mobile
  - Font sizes scale down slightly (H1: 28px, Body: 15px)
  - Images stack vertically, max-width to prevent overflow
  - Touch-friendly tap target for entire card (min 44x44px maintained)
