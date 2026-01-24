# CSS Organization Guide

This document explains the CSS structure and how styles are organized in the Agritek-Ai application.

## Directory Structure

```
src/
├── styles/
│   ├── Global.css          # Global styles and animations
│   ├── Header.css          # Header component styles
│   ├── Sidebar.css         # Sidebar navigation styles
│   ├── Dashboard.css       # Dashboard page styles
│   ├── Login.css           # Login/Registration page styles
│   ├── PlantGuide.css      # Plant guide page styles
│   ├── Schedule.css        # Schedule/Tasks page styles
│   ├── Weather.css         # Weather page styles
│   └── CropIdentifier.css  # Crop identifier feature styles
├── components/
│   ├── Header.jsx          # imports Header.css
│   ├── Sidebar.jsx         # imports Sidebar.css
│   ├── Dashboard.jsx       # imports Dashboard.css
│   ├── Login.jsx           # imports Login.css
│   ├── PlantGuide.jsx      # imports PlantGuide.css
│   ├── Schedule.jsx        # imports Schedule.css
│   ├── Weather.jsx         # imports Weather.css
│   └── CropIdentifier.jsx  # imports CropIdentifier.css
└── App.jsx                 # imports Global.css
```

## CSS Files Overview

### Global.css

- **Purpose**: Base styles, global animations, and layout utilities
- **Contents**:
  - Reset styles (margin, padding, box-sizing)
  - Body and font styling
  - Main app layout (flexbox)
  - Card component base styles
  - Animation keyframes (fadeIn, slideUp)
  - Responsive breakpoints for main layout

### Header.css

- **Purpose**: Header component styling
- **Contents**:
  - Header gradient background
  - Logo and tagline styling
  - Logout button styles
  - Responsive header layout

### Sidebar.css

- **Purpose**: Navigation sidebar styling
- **Contents**:
  - Sidebar layout and dimensions
  - Menu item styling (normal, hover, active states)
  - Menu icons and labels
  - Sidebar footer
  - Mobile responsive navigation (horizontal menu)

### Dashboard.css

- **Purpose**: Dashboard/home page styling
- **Contents**:
  - Dashboard header
  - Location form styling
  - Dashboard grid layout
  - Weather display cards
  - Plant list styling
  - Task list with priority indicators
  - Tips list styling
  - Responsive grid adjustments

### Login.css

- **Purpose**: Login and registration page styling
- **Contents**:
  - Login container background
  - Login form cards
  - Form inputs and labels
  - Farm size selection buttons
  - Login button styles
  - Features list sidebar
  - Responsive container layout

### PlantGuide.css

- **Purpose**: Plant guide/catalog page styling
- **Contents**:
  - Guide header
  - Search input styling
  - Filter buttons
  - Plant grid layout
  - Plant card styles
  - Plant type badges
  - Selected plant detail view
  - Detail cards and local tips
  - View details button styles

### Schedule.css

- **Purpose**: Schedule and task management page styling
- **Contents**:
  - Schedule header and timeframe selector
  - Weekly schedule day cards
  - Monthly schedule view
  - Task list items
  - Harvest countdown sidebar
  - Quick add task form
  - Progress statistics
  - Responsive schedule layout

### Weather.css

- **Purpose**: Weather and farming recommendations page styling
- **Contents**:
  - Weather header
  - Current weather display with gradient
  - Weather detail items
  - 7-day forecast grid
  - Farming recommendations cards
  - Weather alerts
  - Irrigation schedule
  - Responsive weather layout

### CropIdentifier.css

- **Purpose**: Crop identification feature styling
- **Contents**:
  - Image upload area
  - Image preview styling
  - Upload buttons and controls
  - Result display section
  - Confidence badge
  - Crop detail information cards
  - Pests and diseases list
  - Cultivation tips list
  - Error messages

## Styling Standards

### Color Scheme

- **Primary Green**: #2e7d32 (main brand color)
- **Secondary Green**: #388e3c (lighter green)
- **Blue (Weather)**: #2196f3
- **Backgrounds**: #f5f7fa (light gray)
- **Cards**: white with subtle shadows
- **Text**: #333 (dark) and #666 (medium)

### Spacing

- **Padding**: 0.5rem, 0.75rem, 1rem, 1.5rem, 2rem
- **Gaps**: 0.5rem, 1rem, 1.5rem, 2rem
- **Margins**: Follows similar scale

### Typography

- **Font**: System fonts (-apple-system, BlinkMacSystemFont, 'Segoe UI', etc.)
- **Header sizes**: h1 (2rem), h2 (1.75rem), h3 (1.25rem), h4 (1.1rem)
- **Base font size**: 1rem (16px)

### Shadows

- **Light**: 0 2px 8px rgba(0, 0, 0, 0.08)
- **Medium**: 0 4px 12px rgba(0, 0, 0, 0.1)
- **Heavy**: 0 10px 30px rgba(0, 0, 0, 0.1)

### Border Radius

- **Small**: 6px (form inputs)
- **Medium**: 8px (buttons, cards)
- **Large**: 12px (main cards)
- **Extra Large**: 16px (featured cards)

## Responsive Design

### Breakpoints

- **Mobile**: max-width 768px
- Most styles adapt for single column layouts below 768px

### Mobile Optimizations

- Sidebar becomes horizontal scrollable menu
- Grid layouts convert to single column
- Padding and spacing reduced on mobile
- Touch-friendly button sizes maintained

## How to Use

### Importing CSS in Components

```jsx
import "../styles/ComponentName.css";
```

### Adding New Component Styles

1. Create a new CSS file in `src/styles/` following the naming convention
2. Import it in the corresponding component: `import '../styles/NewComponent.css';`
3. Use scoped class names prefixed with component context (e.g., `.component-name-element`)
4. Keep mobile responsiveness in mind with `@media` queries

## Best Practices

1. **Class Naming**: Use kebab-case and be descriptive
   - ✓ Good: `.schedule-header`, `.plant-card-icon`
   - ✗ Avoid: `.header`, `.icon`

2. **Organization**: Group related styles together
   - Layout styles first
   - Typography second
   - Colors and effects third
   - Responsive design at the end

3. **Consistency**:
   - Use the defined color scheme
   - Maintain consistent spacing values
   - Follow shadow patterns

4. **Responsive First**:
   - Write mobile styles as default
   - Use `@media (max-width: 768px)` for larger screens (mobile-first approach)
   - Or use `@media (max-width: 768px)` to adjust for smaller screens

5. **Animations**:
   - Use fadeIn for element appearances
   - Use slideUp for modal/overlay appearances
   - Keep animations smooth and short (0.3s - 0.5s)

## Testing CSS Changes

After modifying CSS files:

1. No build step needed for CSS changes
2. Refresh the browser to see changes immediately
3. Check responsiveness at different viewport sizes
4. Verify color contrast for accessibility
