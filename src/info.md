# DriveX Motors — PWA & Admin Panel Master Architecture & Development Prompt

> **Application Name:** DriveX Motors  
> **App Type:** Mobile-First Progressive Web App (PWA) + Responsive Admin Panel  
> **Primary Objective:** Build a high-converting, low-friction second-hand car marketplace platform allowing users to browse/contact sales directly and admins to manage inventory efficiently.  
> **Design Aesthetic:** Modern Light Theme ("Alpine White & Speed Cobalt") — crisp, high-contrast, premium showroom look.

---

## 🎨 Design System & Color Palette

- **Base Background:** `#F8FAFC` (Slate Ultra-Light Gray)
- **Surface / Card Background:** `#FFFFFF` (Pure White with subtle `#E2E8F0` borders & soft shadows)
- **Primary Accent:** `#2563EB` (Electric Cobalt Blue — Primary Buttons, Active States)
- **Secondary Accent:** `#0284C7` (Sky Cyan — Price tags, spec badges, highlighted metrics)
- **Success / Status Green:** `#16A34A` (Available / Approved badges, background `#DCFCE7`)
- **Warning / Pending Yellow:** `#D97706` (Reserved / Pending badges, background `#FEF3C7`)
- **Text Primary:** `#0F172A` (Deep Slate — High contrast headlines & titles)
- **Text Secondary:** `#64748B` (Muted Slate — Subtitles, specs, metadata)
- **Font Stack:** Modern Sans-Serif (Inter, System UI, or SF Pro)

---

## 🏗️ Technology Architecture

- **Frontend:** React with router + Vite (PWA configured)
- **Styling & UI:** Tailwind CSS, Lucide Icons, Framer Motion (micro-interactions)
- **PWA Capabilities:** Workbox Service Worker, Web App Manifest (`manifest.json`), IndexedDB / LocalStorage for offline saved cars, Web Share API, Camera API integration.
- **Backend / Database:** Node.js (Hono / Express / NestJS) or Firebase / Supabase.
- **Image Optimization:** Client-side image compression (via `browser-image-compression` or Canvas) before cloud storage upload (Cloudflare R2 / AWS S3 / Cloudinary).

---

## 📋 Feature-by-Feature Implementation Requirements

### 📱 Module 1: Public Buyer PWA (Mobile-First UI)

#### 1.1 Header & Search Bar Component
- **Header Top Bar:** Brand logo "DriveX Motors", location pin selector dropdown, and search notification icon.
- **Instant Search Field:** Real-time filter input searching by Make, Model, or Keyword.
- **Horizontally Scrollable Filter Pills:** Quick category filters: `[ All ]`, `[ SUVs ]`, `[ Under $20k ]`, `[ Electric/Hybrid ]`, `[ Sedans ]`, `[ Sports ]`.
- **Advanced Filter Drawer/Modal:** Sliders for Price Range, Mileage, Year, Fuel Type (Petrol, Diesel, Hybrid, EV), and Transmission (Automatic, Manual).

#### 1.2 Vehicle Card Component (Grid / Feed View)
- **Visual Presentation:** 4:5 vertical swipeable image carousel aspect ratio with photo indicator dots (`1/6`).
- **Interactive Save Toggle:** Floating heart icon allowing users to save/bookmark vehicles offline in IndexedDB.
- **Vehicle Information Layout:**
  - **Title:** Bold dark typography (e.g., `2023 Porsche 911 Carrera S`).
  - **Price Tag:** Bold `$112,000` with an estimated monthly calculation badge (`$1,450/mo`).
  - **Micro-Spec Badges Grid:** Clean `#F1F5F9` gray background chips: `[ 📅 2023 ]`, `[ 🛣️ 8,400 mi ]`, `[ ⚙️ Automatic ]`, `[ ⛽ Petrol ]`.
- **Zero-Friction Lead Contact Buttons:**
  - **WhatsApp Direct CTA:** Electric Cobalt Blue primary button (`#2563EB`) opening WhatsApp with pre-filled message:  
    `"Hi DriveX Motors, I am interested in the 2023 Porsche 911 Carrera S (ID: #DX-9021). Is it available for a test drive?"`
  - **Direct Phone Call CTA:** Light outline button linking directly to `tel:+1234567890`.

#### 1.3 Detailed Vehicle Page (Modal / Page)
- Full-screen high-res gallery with pinch-to-zoom support.
- Full vehicle overview, seller notes, accident history badge, service records status.
- **Interactive Spec Sheet Grid:** Expandable accordion or visual 2x4 spec grid (Horsepower, Engine size, Drivetrain, Exterior/Interior colors).
- **Features Checklist:** Icon badges for features (`Sunroof`, `Leather Seats`, `Navigation`, `360 Camera`, `Apple CarPlay`).
- **Sticky Thumb-Zone Footer:** Fixed bottom bar displaying Price on the left and primary CTA "Chat on WhatsApp" on the right.

#### 1.4 Offline & PWA Specifics
- Add to Home Screen (A2HS) install prompt banner.
- Offline support: Saved favorite cars accessible without active internet connection.
- Web Share API button allowing one-tap sharing to messaging apps.

---

### ⚙️ Module 2: Admin Management Panel (Desktop & Tablet)

#### 2.1 Admin Dashboard & Metrics Overview
- **Sidebar Navigation:** Clean vertical navigation with menu items:
  `Dashboard`, `Vehicle Inventory`, `Add New Car`, `Leads & Inquiries`, `Settings`.
- **Key Metrics Row (4 Summary Cards):**
  - **Total Listed Vehicles:** e.g., `42 Active`
  - **Pending Approvals / Review:** e.g., `3 Pending`
  - **Sold Vehicles (This Month):** e.g., `18 Sold`
  - **Total WhatsApp Leads Tapped:** e.g., `214 Leads`

#### 2.2 Vehicle Inventory Table
- Responsive Data Table with search, sorting, and multi-select batch actions.
- Columns: `Thumbnail`, `Vehicle Name`, `Price ($)`, `Year / Mileage`, `Status Badge (Available/Reserved/Sold)`, `Views/Leads`, `Actions (Edit/Delete/Mark Sold)`.
- Quick status filter tabs: `All`, `Available`, `Reserved`, `Sold`.

#### 2.3 "Add / Edit New Vehicle" Multi-Step Wizard
- **Step 1: Vehicle Basics & Pricing**
  - Inputs for Title, Make/Brand (Dropdown), Model, Year, Mileage, Price ($), Estimated Monthly ($), Stock ID.
- **Step 2: Media Uploader**
  - Drag-and-drop file upload zone supporting multi-image selection.
  - Automatic client-side image compression before upload.
  - Thumbnail re-ordering via drag-and-drop. Cover image selection tag.
- **Step 3: Specifications & Feature Badges**
  - Dropdowns for Transmission, Fuel Type, Engine Capacity, Drivetrain (FWD/RWD/AWD), Body Style.
  - Multi-select feature chip toggles (`Sunroof`, `Leather Seats`, `Heated Seats`, `Keyless Entry`, `Reverse Camera`, etc.).
- **Step 4: Vehicle Description & Publish**
  - Rich text description box for vehicle history, condition notes, and warranty details.
  - Action Buttons: `Save as Draft` (Outline button) and `Publish Vehicle` (Electric Blue solid button).

---

## 🚀 Execution Order Strategy for Build Agent

When executing this project, build and verify each phase sequentially:

1. **Phase 1 — Setup & Design Tokens:** Configure Tailwind theme, colors, typography, and PWA manifest (`manifest.json` & service worker).
2. **Phase 2 — Buyer PWA Core Components:** Build the Header, Search & Filter pills, Vehicle Card component, and WhatsApp deep-link handler.
3. **Phase 3 — Buyer Detail View & Saved Cars:** Build the car detail view modal/page and IndexedDB favorite storage hook.
4. **Phase 4 — Admin Layout & Inventory Data Table:** Build the dashboard layout, metrics cards, and inventory management table.
5. **Phase 5 — Admin Multi-Step Add Car Wizard:** Build the drag-and-drop image upload module and spec input form.
6. **Phase 6 — State Management & API Integration:** Connect mock/live API endpoints and verify responsiveness across mobile and desktop viewports.