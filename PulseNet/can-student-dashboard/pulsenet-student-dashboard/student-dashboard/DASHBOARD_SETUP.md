# PulseNet Student Dashboard - Visual Shell Setup

A futuristic, ambient AI workspace student dashboard built with Next.js 16, TypeScript, Tailwind CSS 4, and Framer Motion.

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Component Structure](#component-structure)
- [Getting Started](#getting-started)
- [Theme & Design System](#theme--design-system)
- [Features](#features)

## 🎨 Overview

The dashboard features a **calm, premium ambient design** with:
- **Deep navy/indigo/purple gradient backgrounds** with subtle glows
- **Floating particle animations** for atmospheric depth
- **Blurred blob elements** creating soft, organic shapes
- **Glass-morphism effects** for modern UI elegance
- **Floating vertical dock navigation** (icons-only, expands on hover)
- **Premium header** with product branding and status indicator
- **Smooth Framer Motion animations** throughout

### Design Philosophy
- ✨ Ambient, not cyberpunk
- 🧊 Glass-morphism and soft shadows
- 🌈 Gradient text and glowing accents
- 🎭 Smooth transitions and micro-interactions
- 🎯 Focus on content, not chrome

## 🏗️ Architecture

```
app/
├── components/
│   ├── ambient/
│   │   └── background.tsx          # Full-screen ambient background system
│   ├── layout/
│   │   ├── app-header.tsx          # Top header with branding & status
│   │   └── dashboard-layout.tsx    # Main layout wrapper
│   ├── navigation/
│   │   └── floating-dock.tsx       # Expandable vertical dock nav
│   ├── ui/
│   │   └── status-chip.tsx         # Status indicator component
│   └── pages/
│       ├── home-page.tsx           # Dashboard home content
│       ├── focus-page.tsx          # Live Focus section
│       ├── understanding-page.tsx  # Understanding section
│       ├── insights-page.tsx       # Insights section
│       └── settings-page.tsx       # Settings section
├── focus/
│   └── page.tsx                    # Route: /focus
├── understanding/
│   └── page.tsx                    # Route: /understanding
├── insights/
│   └── page.tsx                    # Route: /insights
├── settings/
│   └── page.tsx                    # Route: /settings
├── layout.tsx                      # Root layout
├── page.tsx                        # Home route (/)
└── globals.css                     # Global styles & animations
```

## 🧩 Component Structure

### 1. **Ambient Background** (`ambient/background.tsx`)
Client component system providing:
- `BackgroundGradient()` - Layered color gradients
- `AmbientBlobs()` - Animated blob shapes
- `FloatingParticles()` - Canvas-based particle animation
- `NoiseOverlay()` - Subtle texture
- `AmbientBackground()` - Complete composition

**Used in:** Root layout background

### 2. **App Header** (`layout/app-header.tsx`)
Displays:
- Product name with animated gradient
- Icon with glow effect
- Status chip (connected/idle/analyzing)
- Glass-morphism container

**Props:**
```typescript
interface AppHeaderProps {
  status?: "connected" | "idle" | "analyzing";
}
```

### 3. **Status Chip** (`ui/status-chip.tsx`)
Indicator component with:
- Animated pulsing dot
- Color-coded status (emerald/slate/indigo)
- Real-time status updates

**Props:**
```typescript
interface StatusChipProps {
  status: "connected" | "idle" | "analyzing";
}
```

### 4. **Floating Dock** (`navigation/floating-dock.tsx`)
Primary navigation with:
- **4 Navigation Items:**
  - Live Focus (Eye icon)
  - Understanding (Brain icon)
  - Insights (TrendingUp icon)
  - Settings (Settings icon)
- **Hover Expansion:** Icons only by default, labels appear on hover
- **Active Indicator:** Animated line showing current route
- **Glass-morphism container** with hover glow effect

**Features:**
- Route-aware active states
- Smooth label animations
- Icon glow effects
- Touch-friendly on mobile (expands on click)

### 5. **Dashboard Layout** (`layout/dashboard-layout.tsx`)
Main wrapper combining:
- Ambient background
- Header
- Navigation dock
- Content area with proper spacing

**Props:**
```typescript
interface DashboardLayoutProps {
  children: ReactNode;
  headerStatus?: "connected" | "idle" | "analyzing";
}
```

### 6. **Page Content Components** (`pages/*.tsx`)
Reusable page content templates:
- `HomePageContent()` - Dashboard overview
- `FocusPageContent()` - Live focus metrics
- `UnderstandingPageContent()` - Comprehension tracking
- `InsightsPageContent()` - Analytics & trends
- `SettingsPageContent()` - User preferences

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ with npm/yarn/pnpm
- Next.js 16.2.6
- React 19.2.4
- TypeScript 5

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Install required packages (if not already installed):**
   ```bash
   npm install framer-motion lucide-react
   npm install -D @types/node @types/react @types/react-dom
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open browser:**
   ```
   http://localhost:3000
   ```

### Navigation Routes
- `/` - Home/Dashboard
- `/focus` - Live Focus Monitoring
- `/understanding` - Understanding & Comprehension
- `/insights` - Analytics & Insights
- `/settings` - User Settings

## 🎨 Theme & Design System

### Color Palette
```
Primary: Deep Navy/Indigo/Purple
├── slate-950: #0f172a
├── indigo: rgba(99, 102, 241, x)
├── purple: rgba(139, 92, 246, x)
└── blue: rgba(59, 130, 246, x)

Accent Colors:
├── Emerald (success): rgba(16, 185, 129, x)
├── Blue (info): rgba(59, 130, 246, x)
├── Purple (highlight): rgba(139, 92, 246, x)
├── Amber (warning): rgba(217, 119, 6, x)
└── Red (danger): rgba(220, 38, 38, x)
```

### Typography
- **Headings:** `font-bold`, gradient text (`bg-clip-text text-transparent`)
- **Body:** `font-medium` for secondary, regular for tertiary
- **Sizes:** 4xl (headlines) → sm (captions)

### Spacing
- Container padding: `px-6 py-4` (header/cards)
- Gap between elements: `gap-6` (large), `gap-4` (medium), `gap-2` (small)
- Card padding: `p-6` to `p-8`

### Border Radius
- Small: `rounded-lg` (controls, small elements)
- Medium: `rounded-xl` (cards)
- Large: `rounded-2xl` (containers, dock)

### Effects
- **Glass Morphism:** `backdrop-blur-xl bg-white/5 border border-white/10`
- **Shadows:** `shadow-xl`, `shadow-2xl`
- **Glows:** `shadow-[0_0_32px_rgba(99,102,241,0.2)]`

## ✨ Features

### Animations
- **Blob animation:** 7s continuous, 3 blobs with staggered delays
- **Float animation:** Subtle 3s up-down motion
- **Shimmer:** 2s horizontal gradient sweep
- **Glow pulse:** 2s opacity pulse effect
- **Framer Motion:**
  - Dock expansion on hover
  - Page transitions (fade + slide)
  - Progress bars with delayed fills
  - Card hover effects

### Responsive Design
- **Mobile:** Single column, dock expands on touch
- **Tablet:** 2 columns for card grids
- **Desktop:** 3 columns, full dock animation
- **Breakpoints:** sm, md, lg using Tailwind defaults

### Performance
- Canvas-based particles (GPU accelerated)
- Lazy animations with `animation-delay`
- Optimized blur and backdrop filters
- Next.js Image optimization ready

### Accessibility
- Semantic HTML structure
- Proper contrast ratios
- Keyboard navigation via Next.js Link
- ARIA labels on interactive elements

## 📦 Dependencies

```json
{
  "dependencies": {
    "next": "16.2.6",
    "react": "19.2.4",
    "react-dom": "19.2.4",
    "framer-motion": "^12.40.0",
    "lucide-react": "^1.17.0"
  },
  "devDependencies": {
    "typescript": "^5",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@tailwindcss/postcss": "^4",
    "tailwindcss": "^4",
    "eslint": "^9",
    "eslint-config-next": "16.2.6"
  }
}
```

## 🔧 Customization

### Changing Colors
Edit `app/globals.css` and `tailwind.config.ts`:
```css
/* In globals.css */
:root {
  --background: #0f172a; /* Change base color */
}
```

### Adding More Navigation Items
In `app/components/navigation/floating-dock.tsx`:
```typescript
const navItems: NavItem[] = [
  // Add new items here
  {
    id: "newpage",
    label: "New Page",
    icon: <IconComponent className="w-5 h-5" />,
    href: "/newpage",
  },
];
```

### Adjusting Animation Speed
In `app/globals.css`:
```css
@keyframes blob {
  /* Change animation duration in component */
  animation: blob 7s infinite; /* Adjust 7s value */
}
```

## 📚 Usage Examples

### Using DashboardLayout
```typescript
export default function MyPage() {
  return (
    <DashboardLayout headerStatus="connected">
      <div>Your page content here</div>
    </DashboardLayout>
  );
}
```

### Using StatusChip
```typescript
import { StatusChip } from "@/app/components/ui/status-chip";

<StatusChip status="analyzing" />
```

### Using Framer Motion
```typescript
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

## 🎯 Best Practices

1. **Always use `"use client"`** for components with Framer Motion or browser APIs
2. **Keep components focused** - one responsibility per component
3. **Use TypeScript** for type safety across the dashboard
4. **Leverage `@/` path alias** for clean imports
5. **Test on mobile** - use Chrome DevTools responsive mode
6. **Optimize images** - use Next.js Image component
7. **Monitor performance** - watch for layout shifts

## 🚦 Troubleshooting

### Animations not working?
- Ensure `framer-motion` is installed
- Check component has `"use client"` directive
- Verify `tailwind.config.ts` has animation definitions

### Styles not applying?
- Clear `.next` folder: `rm -rf .next`
- Rebuild: `npm run dev`
- Check CSS file is imported in `layout.tsx`

### Path aliases not resolving?
- Verify `tsconfig.json` has correct `paths` configuration
- Restart TypeScript server in IDE
- Check file extensions match imports

## 📄 License

Part of PulseNet Student Dashboard Project

---

**Happy building! 🚀**
