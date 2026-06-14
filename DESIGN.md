# SMARTPARKING REPORT - Design System & UI/UX Concept

## 1. UI/UX Concept
The design follows a **Smart City Command Center** aesthetic. It prioritizes data clarity, professional elegance, and trustworthy interaction. The interface is designed for municipal operators in Kabupaten Bandung to efficiently monitor and manage parking violations.

## 2. Design System
### Color System
- **Primary:** `#2563EB` (Trust, Authority)
- **Secondary:** `#0F172A` (Professionalism, Depth)
- **Accent:** `#14B8A6` (Modernity, Technology)
- **Success:** `#10B981` (Completed, Safe)
- **Warning:** `#F59E0B` (Attention Required)
- **Danger:** `#EF4444` (Urgent, Violation)

### Typography
- **Primary Font:** Inter (Modern, Highly Readable)
- **Weights:** 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)

## 3. CSS Architecture
- **variables.css:** Centralized design tokens.
- **global.css:** Base resets and typography.
- **utilities.css:** Atomic layout and spacing classes.
- **animations.css:** Subtle, professional motion.
- **components.css:** Reusable UI component foundations.

## 4. React Component Hierarchy
- **Layouts:** `DashboardLayout`, `AuthLayout`
- **UI Components:** `Button`, `Card`, `Badge`, `Table`, `Modal`, `Input`
- **Form Components:** `LoginForm`, `RegisterForm`, `LaporanForm`
- **Pages:** Modular page components organized by feature.

## 5. Dashboard Strategy
The dashboard uses a 4-column KPI grid at the top followed by a large data table for recent reports. This "Information First" approach ensures operators see critical metrics immediately.

## 6. Business Rules Implementation
Violation status is automatically categorized in the frontend for visual feedback:
- `1-5` vehicles: **Ringan** (Green/Success)
- `6-15` vehicles: **Sedang** (Yellow/Warning)
- `>15` vehicles: **Berat** (Red/Danger)

## 7. Responsive Strategy
- **Desktop:** Sidebar visible, full data grid.
- **Tablet:** Collapsible sidebar, optimized table.
- **Mobile:** Bottom navigation or hamburger menu, stackable cards instead of tables.

## 8. Visual Inspiration
- **Linear:** For its clean lines and focus on task management.
- **Stripe:** For its professional dashboard structure and typography.
- **Municipal Dashboards:** For the authoritative and data-driven feel.
