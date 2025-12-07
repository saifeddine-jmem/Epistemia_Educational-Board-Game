# 🎨 EPISTEMIA THEME COLOR REFERENCE GUIDE

## Primary Color Palette

### Burgundy (Primary Brand Color)
- **Hex**: #8B1538
- **RGB**: 139, 21, 56
- **Usage**: Main accent, titles, borders, interactive elements
- **Best For**: Headlines, primary buttons, key interactive elements
- **Gradient Match**: Burgundy → Gold

### Gold (Premium Highlight)
- **Hex**: #F4C430
- **RGB**: 244, 196, 48
- **Usage**: Premium accents, highlights, borders, glows
- **Best For**: Borders, highlights, text glows, premium elements
- **Gradient Match**: Burgundy ← Gold → Orange

### Teal (Secondary Background)
- **Hex**: #1B4D45
- **RGB**: 27, 77, 69
- **Usage**: Dark backgrounds, secondary navigation
- **Best For**: Background tints, secondary cards
- **Gradient Match**: Teal → Navy

### Navy (Alternative Dark)
- **Hex**: #1C3A5C
- **RGB**: 28, 58, 92
- **Usage**: Dark backgrounds, contrast backgrounds
- **Best For**: Alternative backgrounds, card bodies
- **Gradient Match**: Teal → Navy

### Orange (Warmth Accent)
- **Hex**: #D97E2A
- **RGB**: 217, 126, 42
- **Usage**: Warmth, secondary accent
- **Best For**: Complementary highlights
- **Gradient Match**: Gold ← Orange

### Light Blue (Secondary Interactive)
- **Hex**: #5DADE2
- **RGB**: 93, 173, 226
- **Usage**: Secondary interactive elements
- **Best For**: Alternative hover states
- **Gradient Match**: Teal → Light Blue

### Beige (Background)
- **Hex**: #F5F1E8
- **RGB**: 245, 241, 232
- **Usage**: Primary background color
- **Best For**: Card backgrounds, page backgrounds
- **Gradient Match**: Beige blends (white → beige)

## Square Colors (Game Board)

### Easy Difficulty (Green)
- **Hex**: #5FD89C
- **RGB**: 95, 216, 156
- **Usage**: Easy question squares
- **Visual Style**: Bright, welcoming green
- **Text Color**: Dark gray or white

### Medium Difficulty (Gold)
- **Hex**: #F4C430
- **RGB**: 244, 196, 48
- **Usage**: Medium difficulty question squares
- **Visual Style**: Premium, warm gold
- **Text Color**: Dark gray or dark navy

### Hard Difficulty (Red)
- **Hex**: #C1272D
- **RGB**: 193, 39, 45
- **Usage**: Hard difficulty question squares
- **Visual Style**: Deep, sophisticated red
- **Text Color**: White

### Random Difficulty (Beige)
- **Hex**: #F5F1E8
- **RGB**: 245, 241, 232
- **Usage**: Random difficulty squares
- **Visual Style**: Neutral, warm beige
- **Text Color**: Dark gray or burgundy

### Start Position (Teal)
- **Hex**: #1B4D45
- **RGB**: 27, 77, 69
- **Usage**: Starting square on board
- **Visual Style**: Dark, professional teal
- **Text Color**: Gold or white

### End Position (Gold)
- **Hex**: #F4C430
- **RGB**: 244, 196, 48
- **Usage**: Final/end square on board
- **Visual Style**: Premium, celebratory gold
- **Text Color**: Dark gray or dark navy

## Gradient Definitions

### Dark Gradient (Background)
```css
background: linear-gradient(135deg, #1B4D45 0%, #1C3A5C 100%);
```
- **Purpose**: Premium dark backgrounds
- **Angle**: 135 degrees (top-left to bottom-right)
- **Direction**: Teal → Navy

### Warm Gradient (Accent)
```css
background: linear-gradient(135deg, #F4C430 0%, #D97E2A 100%);
```
- **Purpose**: Warm accent backgrounds
- **Angle**: 135 degrees
- **Direction**: Gold → Orange

### Premium Gradient (Primary)
```css
background: linear-gradient(135deg, #8B1538 0%, #F4C430 100%);
```
- **Purpose**: Premium accent backgrounds
- **Angle**: 135 degrees
- **Direction**: Burgundy → Gold

## Shadow System

### Medium Shadow
```css
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
```
- **Usage**: Standard card shadows
- **Elevation**: Normal elements
- **Blur Radius**: 6px

### Large Shadow
```css
box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
```
- **Usage**: Elevated cards, hover states
- **Elevation**: Above normal elements
- **Blur Radius**: 15px

### Extra Large Shadow
```css
box-shadow: 0 20px 25px rgba(0, 0, 0, 0.15);
```
- **Usage**: Premium elements, focus states
- **Elevation**: Maximum depth
- **Blur Radius**: 25px

## Glow Effects

### Gold Glow (Premium)
```css
box-shadow: 0 0 20px rgba(244, 196, 48, 0.8);
```
- **Purpose**: Premium element highlights
- **Color**: Gold with 80% opacity
- **Blur Radius**: 20px

### Gold Inner Glow (Depth)
```css
box-shadow: inset 0 0 10px rgba(244, 196, 48, 0.3);
```
- **Purpose**: Inner depth on active elements
- **Color**: Gold with 30% opacity
- **Blur Radius**: 10px

## Text Effects

### Gold Text Glow (Title)
```css
text-shadow: 0 2px 8px rgba(212, 175, 55, 0.6),
             0 4px 12px rgba(0, 0, 0, 0.2);
```
- **Purpose**: Enhanced title visibility
- **Primary**: Gold glow shadow
- **Secondary**: Dark depth shadow

### Gradient Text (Premium)
```css
background: linear-gradient(90deg, #8B1538, #F4C430);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```
- **Purpose**: Premium gradient text effect
- **Direction**: Left to right
- **Gradient**: Burgundy → Gold

## Color Usage by Component

### Buttons & Interactive
- **Primary Button**: Burgundy background, gold border on hover
- **Secondary Button**: Gold background, burgundy text
- **Hover State**: Scale 1.08, gold shadow glow
- **Active State**: Gradient background, darker shade

### Cards & Containers
- **Card Background**: White or warm beige gradient
- **Card Header**: Gold border-bottom (2px)
- **Card Title**: Burgundy color, font-weight 700
- **Card Border**: Top or left border in gold/teal/burgundy

### Input Fields
- **Border**: Gold (#F4C430)
- **Focus**: Burgundy border, gold shadow glow
- **Background**: White
- **Text**: Dark gray

### Modals & Overlays
- **Overlay**: rgba(0, 0, 0, 0.7) - 70% black
- **Modal Background**: White or light beige
- **Modal Header**: Gold top border (4px)
- **Modal Shadow**: --shadow-xl for prominence

## Accessibility Considerations

### Contrast Ratios
- **Burgundy on White**: 9.5:1 (AAA compliant)
- **Gold on Dark**: 5.2:1 (AA compliant)
- **Navy on Beige**: 7.3:1 (AAA compliant)

### Color Blind Friendly
- Uses shape + color differentiation
- Easy/Medium/Hard identified by position + color
- Green is not sole indicator of success
- Red is not sole indicator of error

### High Contrast Mode
- All text maintains legibility
- Borders provide visual structure
- Shadows provide depth indication
- Gradients optional (base colors work alone)

## CSS Variables (Implementation)

### Color Variables
```css
--color-burgundy: #8B1538;
--color-gold: #D4AF37;
--color-teal: #1B4D45;
--color-navy: #1C3A5C;
--color-orange: #D97E2A;
--color-lightblue: #5DADE2;
--color-beige: #F5F1E8;
--color-white: #FFFFFF;
```

### Gradient Variables
```css
--gradient-dark: linear-gradient(135deg, #1B4D45 0%, #1C3A5C 100%);
--gradient-warm: linear-gradient(135deg, #F4C430 0%, #D97E2A 100%);
--gradient-premium: linear-gradient(135deg, #8B1538 0%, #F4C430 100%);
```

### Shadow Variables
```css
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
```

## Typography Colors

### Headings
- **H1 (Title)**: Burgundy with gold text-shadow
- **H2 (Subtitle)**: Gold color
- **H3 (Section Header)**: Burgundy, font-weight 700

### Body Text
- **Primary**: Dark gray (#333333)
- **Secondary**: Medium gray (#666666)
- **Light**: Light gray (#999999)

### Links & Interactive Text
- **Link Color**: Burgundy (#8B1538)
- **Link Hover**: Gold with underline
- **Active Link**: Burgundy with different style

## Animation & Transition Colors

### Hover Effects
- **Color Transition**: Gold/burgundy blend
- **Duration**: 0.3s ease
- **Scale**: 1.05 → 1.08
- **Shadow Intensity**: Increases

### Active State
- **Color Change**: Gradient highlight
- **Animation**: 0.2s ease-out
- **Feedback**: Immediate visual response

## Dark Mode Adaptation (Future)

When implementing dark mode:
- **Invert backgrounds**: Beige → Dark gray/navy
- **Lighten text**: Dark gray → Light gray/white
- **Reduce glow intensity**: Lower opacity on shadows
- **Maintain color hierarchy**: Keep burgundy/gold prominence

---

## Usage Quick Reference

| Component | Background | Text | Border | Highlight |
|-----------|-----------|------|--------|-----------|
| Buttons | Burgundy | White | Gold | Gold glow |
| Cards | White/Beige | Burgundy | Gold/Teal | --shadow-xl |
| Board | Beige gradient | -- | Gold | Current: Gold glow |
| Easy Square | #5FD89C | Dark | Burgundy | Score: +5 |
| Medium Square | #F4C430 | Dark | Burgundy | Score: +10 |
| Hard Square | #C1272D | White | Burgundy | Score: +15 |
| Random Square | #F5F1E8 | Burgundy | Burgundy | Score: ? |
| Podium Rank 1 | Cream | Burgundy | Gold | --shadow-xl |
| Podium Rank 2 | Gray | Dark | Silver | --shadow-lg |
| Podium Rank 3 | Warm | Dark | Bronze | --shadow-md |

---

**This color guide ensures consistency across all Epistemia game components and enables quick updates to the theme in the future.**

