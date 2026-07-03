<div align="center">
  <img width="1200" height="400" alt="B2B Sales Platform Banner" src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80" style="border-radius: 12px; object-fit: cover;" />
</div>

# 🚀 Premium Enterprise B2B SaaS Sales Platform

Welcome to the **Premium Enterprise B2B SaaS Sales Platform (MVP)**, an advanced workspace designed to streamline bulk corporate procurement, supply chain logistics, and supplier performance tracking. Engineered specifically for high-volume purchasing agents, finance approvers, and wholesale suppliers, this application bridges the gap between transactional commerce and strategic vendor operations.

---

## 📋 Executive Overview

In the enterprise space, standard e-commerce flows fall short. Wholesale transactions require robust credit limits, quantity-based pricing structures, verification of business credentials, multi-warehouse shipping routes, and formal Request For Quote (RFQ) negotiations. 

This platform addresses these critical constraints by providing a comprehensive B2B portal where:
*   **Procurement Teams** can browse wholesale goods, track bulk pricing tiers, run rapid "Quick Re-orders", and request customized pricing quotes.
*   **Finance Managers** can review pre-authorized credit limits, audit purchase orders (PO), verify wire transfers, and download compliant Tax Invoices.
*   **Suppliers** are assessed via automated KPI metrics, SLA compliance charts, and quality scorecards to safeguard delivery timelines.
*   **Administrators** can orchestrate multi-warehouse loading docks, assign sub-user permission rails, and verify commercial registrations.

---

## 🏗️ Architectural Pattern: Feature-Sliced Design (FSD)

This project strictly adheres to **Feature-Sliced Design (FSD)** principles inside the `src/` directory. FSD enforces a clean, modular hierarchy that decouples cross-cutting concerns, prevents circular imports, and allows engineering teams to scale the application predictably.

```mermaid
graph TD
    subgraph Layers
        AppLayer[app/ - Global config & stores]
        PagesLayer[pages/ - Visual composition routes]
        FeaturesLayer[features/ - Isolated business logic slices]
        SharedLayer[shared/ - Reusable UI, utilities, types]
    end
    AppLayer --> PagesLayer
    PagesLayer --> FeaturesLayer
    FeaturesLayer --> SharedLayer
```

### Layer Breakdown & Design Rationale

1.  **`src/app/` (Application Layer)**
    *   **Purpose**: Orchestrates global initializers, application routing configuration, and centralized state stores.
    *   **Core Assets**: 
        *   [src/App.tsx](file:///c:/Users/vip/Desktop/B2B/src/App.tsx): Dynamic main controller that manages routing, layout scaffolding, and conditional view screens.
        *   [src/index.css](file:///c:/Users/vip/Desktop/B2B/src/index.css): Global styling engine implementing the Tailwind CSS v4 design token configuration.
        *   `src/app/stores/`: Hosts global stores coordinating cross-feature states.
2.  **`src/pages/` (Pages Layer)**
    *   **Purpose**: A composition layer that wraps specific feature modules and layouts into clean visual routes.
    *   **Core Assets**:
        *   [DashboardPage.tsx](file:///c:/Users/vip/Desktop/B2B/src/pages/DashboardPage.tsx): Formulates the central landing portal.
        *   [CatalogPage.tsx](file:///c:/Users/vip/Desktop/B2B/src/pages/CatalogPage.tsx): Composes the supplier catalog view.
        *   [CartPage.tsx](file:///c:/Users/vip/Desktop/B2B/src/pages/CartPage.tsx): Integrates bulk items and the custom RFQ panel.
        *   [CheckoutPage.tsx](file:///c:/Users/vip/Desktop/B2B/src/pages/CheckoutPage.tsx): Displays multi-path payment structures.
        *   [OrdersPage.tsx](file:///c:/Users/vip/Desktop/B2B/src/pages/OrdersPage.tsx): Houses invoice tracking and steps.
        *   [SuppliersPage.tsx](file:///c:/Users/vip/Desktop/B2B/src/pages/SuppliersPage.tsx): Wraps vendor performance evaluations.
        *   [SettingsPage.tsx](file:///c:/Users/vip/Desktop/B2B/src/pages/SettingsPage.tsx): Handles team logs and warehouse configurations.
3.  **`src/features/` (Features Layer)**
    *   **Purpose**: Contains isolated business logic modules sliced by specific product domains. Each slice contains views, actions, and custom hooks.
    *   **Core Slices**:
        *   [AuthView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/auth/AuthView.tsx): Orchestrates authentication credentials and business registration.
        *   [DashboardView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/dashboard/DashboardView.tsx): Renders credit status, KPIs, and fast order widgets.
        *   [CatalogView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/products/CatalogView.tsx): Renders wholesale inventory catalogs and tiered tables.
        *   [CartView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/inventory/CartView.tsx): Computes tiered discounts, weight aggregates, and triggers RFQs.
        *   [CheckoutView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/inventory/CheckoutView.tsx): Implements billing forms, credit updates, and wire uploads.
        *   [OrdersView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/reports/OrdersView.tsx): Executes step fulfillment logs and invoice print templates.
        *   [SuppliersView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/dashboard/SuppliersView.tsx): Houses vendor metric tables and rating radars.
        *   [SettingsView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/notifications/SettingsView.tsx): Controls member invites and warehouse matrices.
4.  **`src/shared/` (Shared Layer)**
    *   **Purpose**: Pure utility and UI primitives entirely decoupled from business logic, ensuring maximum reusability.
    *   **Structure**:
        *   `src/shared/ui/`: Contains atomic elements: [Button.tsx](file:///c:/Users/vip/Desktop/B2B/src/shared/ui/Button.tsx), [Card.tsx](file:///c:/Users/vip/Desktop/B2B/src/shared/ui/Card.tsx), [Input.tsx](file:///c:/Users/vip/Desktop/B2B/src/shared/ui/Input.tsx), and [Table.tsx](file:///c:/Users/vip/Desktop/B2B/src/shared/ui/Table.tsx).
        *   `src/shared/types/`: Centralized interfaces: [index.ts](file:///c:/Users/vip/Desktop/B2B/src/shared/types/index.ts) defining schema types.
        *   `src/shared/utils/`: Generic validators and filters like [validation.ts](file:///c:/Users/vip/Desktop/B2B/src/shared/utils/validation.ts).
        *   `src/shared/data/`: In-memory baseline datasets: [index.ts](file:///c:/Users/vip/Desktop/B2B/src/shared/data/index.ts).
        *   `src/shared/layout/`: Holds layout containers like sidebars and headers.

---

## 🌟 Key Feature Modules (The 8 Core Capabilities)

The platform organizes its business operations across 8 dedicated capability screens, seamlessly mapped to the domain slices:

| Feature Screen | File Path Reference | Key Capability |
| :--- | :--- | :--- |
| **1. Corporate Buyer Dashboard** | [DashboardView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/dashboard/DashboardView.tsx) | Handles available lines of credit status gauges ($24,300 available out of $50,000 credit limit), general procurement KPI summary tiles (Active Orders, Pending Approvals, Total Spend), and the **Quick Re-order** widget for one-click compilation of enterprise supplies. |
| **2. B2B Wholesale Catalog** | [CatalogView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/products/CatalogView.tsx) | Enforces Minimum Order Quantities (MOQ), tracking unique SKUs, and visualizing a dynamic **Tiered Pricing Matrix** (interactive tables displaying unit prices corresponding to quantity ranges). |
| **3. Bulk Cart & RFQ Panel** | [CartView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/inventory/CartView.tsx) | Computes weight aggregates (critical for logistics) and applies dynamic volume discounts. Features a specialized **RFQ Negotiation Flow** allowing procurement managers to request a custom rate quote by specifying target budgets and delivery constraints. |
| **4. B2B Checkout & Corporate Billing** | [CheckoutView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/inventory/CheckoutView.tsx) | Offers a multi-mode payment structure: credit line deductions, Purchase Order (PO) invoice tracking, and bank wire transfer details with commercial verification receipt upload indicators. |
| **5. Invoice & Logistics Tracking** | [OrdersView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/reports/OrdersView.tsx) | Renders active order status via an interactive stepper (Processing, Dispatched, Customs, Arrived) and features placeholder links for downloading compliant tax invoice PDFs. |
| **6. Supplier Performance** | [SuppliersView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/dashboard/SuppliersView.tsx) | Synthesizes complex vendor scorecards tracking supplier risk levels (Low/Medium/High), active logs, and ratings for quality rates, reliability scores, and SLA compliance. |
| **7. Authentication & Registration** | [AuthView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/auth/AuthView.tsx) | Facilitates multi-step corporate sign-ups including legal registration numbers, tax identifiers (EIN), and a drag-and-drop document upload system for commercial business licenses. |
| **8. Settings & Logistics** | [SettingsView.tsx](file:///c:/Users/vip/Desktop/B2B/src/features/notifications/SettingsView.tsx) | Manages corporate warehouse schedules (loading docks, operating windows) and controls team permissions, allowing administrators to invite sub-users as Finance Approvers, Purchasers, or Viewers. |

---

## ⚡ State Management Architecture: Zustand

Global client-side data workflows are managed via **Zustand**, which offers lightweight, highly performant stores that eliminate unnecessary component re-renders.

```mermaid
sequenceDiagram
    participant UI as React UI Component
    participant Store as useCartStore
    participant AuthStore as useAuthStore
    
    UI->>Store: addToCart(product, quantity)
    Store-->>UI: Update Cart Items
    Note over Store: Recalculate dynamic tiers,<br/>weight sums & subtotals
    
    UI->>Store: placeOrder(finalTotal, true)
    Store->>Store: Deduct total from availableCredit
    Store-->>UI: Empty Cart & Update Available Credit
```

### Store Implementations

#### 1. `useCartStore`
Located in [useCartStore.ts](file:///c:/Users/vip/Desktop/B2B/src/app/stores/useCartStore.ts), this store controls wholesale checkout metrics and credit allocations.
*   **Credit Line Limits**: Manages a total corporate credit threshold (`totalCreditLimit`: `$50,000`) and the active credit available (`availableCredit`: `$24,300`).
*   **Wholesale Logic Calculations**:
    *   **Dynamic Tier Matching**: When adding or updating items, the system matches the current quantity against the product's `priceTiers` array (e.g. `minQty` and `maxQty`). It automatically applies the corresponding volume discount.
    *   **Logistical Weight Aggregate**: Dynamically sumulates the total weight of the cart using each product's `weightPerUnit` value.
*   **Key Actions**:
    *   `addToCart(product, qty)`: Handles increments and checks.
    *   `updateQty(productId, qty)`: Dynamically adjusts line items.
    *   `removeItem(productId)`: Filters out lines.
    *   `reorderAll()`: Instantly updates the cart with a preset wholesale collection (10x Server Racks, 5x Pallets of Paper, 10x Corporate Laptops) for rapid procurement.
    *   `placeOrder(finalTotal, isCreditUsed)`: Deducts totals from the remaining lines of credit.

#### 2. `useAuthStore`
Located in [useAuthStore.ts](file:///c:/Users/vip/Desktop/B2B/src/app/stores/useAuthStore.ts), this store manages user profiles, workspaces, and routing states.
*   **User Roles & Security Context**: Emulates roles such as `Procurement Lead` or `Finance Approver` alongside the user profile name and email coordinates.
*   **Workspace Entity Scope**: Tracks the active corporate division (e.g., `Acme Corp. - US Division`).
*   **View Navigation**: Directs the application router to toggle between the 8 screens via `activeScreen` and `setActiveScreen`.

#### 3. `useCommercialStore`
Located in [useCommercialStore.ts](file:///c:/Users/vip/Desktop/B2B/src/app/stores/useCommercialStore.ts), this store acts as the central in-memory database for:
*   Registered wholesale suppliers.
*   Active orders & fulfillment stepper checkpoints.
*   Logistics warehouses and schedule hours.
*   Uploaded corporate document verification records.
*   Submitted Request For Quote (RFQ) proposals.

---

## 📝 Form Architecture & Schema Validation

Form handling combines **React Hook Form** with **Zod** schema validations via the `@hookform/resolvers/zod` adapter. This architecture ensures all business input fields are validated on the client side before submission, preventing invalid data from reaching API layers.

The schemas are central, clean, and located in [validation.ts](file:///c:/Users/vip/Desktop/B2B/src/shared/utils/validation.ts):

### 1. Corporate Registration Validation
Secures the multi-step signup wizard. Validates legal business data and tax ID structures:
```typescript
export const registrationSchema = z.object({
  companyName: z.string().min(2, { message: 'Company legal name is required' }),
  regNumber: z.string().min(2, { message: 'Commercial registration number is required' }),
  taxId: z.string().min(5, { message: 'Tax ID / EIN must be a valid format' }),
  phone: z.string().min(5, { message: 'Corporate phone number is required' }),
  licenseFileName: z.string().nullable().refine((val) => val !== null, {
    message: 'Please upload your commercial license document to proceed',
  }),
});
```

### 2. Corporate Checkout Validation
Ensures logical consistency when placing orders. The checkout system dynamically adapts validator constraints using Zod's `.refine()` logic:
```typescript
export const checkoutSchema = z.object({
  warehouseId: z.string().min(1, { message: 'Please select a receiving warehouse' }),
  loadingDock: z.string().min(1, { message: 'Loading dock number is required' }),
  deliveryInstructions: z.string().min(1, { message: 'Delivery instructions are required' }),
  shippingAddress: z.string().min(1, { message: 'Shipping address is required' }),
  paymentMethod: z.enum(['credit_line', 'po_number', 'bank_wire']),
  poNumber: z.string().optional(),
  billingName: z.string().min(2, { message: 'Billing name is required' }),
  taxId: z.string().min(2, { message: 'Tax ID / EIN is required' }),
  billingContact: z.string().min(2, { message: 'Billing contact name is required' }),
  billingAddress: z.string().min(2, { message: 'Billing address is required' }),
  accountingEmail: z.string().email({ message: 'Enter a valid billing accounting email' }),
}).refine((data) => {
  // If payment method is set to purchase orders, poNumber becomes strictly required.
  if (data.paymentMethod === 'po_number') {
    return !!data.poNumber && data.poNumber.trim().length > 0;
  }
  return true;
}, {
  message: 'Purchase Order (PO) number is required when selecting PO payment terms',
  path: ['poNumber'],
});
```

---

## 🎨 Design Tokens & Visual Language

The visual system is designed to look premium and trustworthy, leveraging Tailwind CSS v4's theme utility configuration in [index.css](file:///c:/Users/vip/Desktop/B2B/src/index.css).

### Color Token Palette

| Token Class / Variable | Computed Hex Value | Architectural Purpose |
| :--- | :--- | :--- |
| `--color-primary-navy` | `#0D1B3E` | The main visual theme. Used for core branding, header states, and sidebar panels. |
| `--color-primary-blue` | `#1A56DB` | Primary accent color. Used for active interaction buttons, badges, links, and highlights. |
| `--color-success-green`| `#10B981` | Positive statuses: Delivered orders, approved licenses, and fully funded credit states. |
| `--color-warning-amber`| `#F59E0B` | Pending actions: Pending invites, orders awaiting approvals, and customs inspections. |
| `--color-danger-red`   | `#EF4444` | Alerts: Exceeded credit limits, low inventory items, and required form fields. |

### Visual Polish & Micro-interactions
*   **Typography Hierarchy**: Renders headers and text using the `Inter` and `Outfit` font faces for a sleek layout. Utilizes `JetBrains Mono` for metadata codes, currencies, and SKUs.
*   **Interactive Scales**: Action buttons and interactive grids leverage standard CSS transitions combined with active-state scales (`active:scale-95`) for direct click feedback.
*   **Visual Highlights**: Subtle focus rings (`focus:ring-2 focus:ring-blue-500/20`), smooth transition durations, and drag-and-drop borders on files are applied globally to enhance the procurement experience.

---

## 🛠️ Local Development & Scripts

Follow these steps to set up, inspect, and run the project locally.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (LTS version recommended).

### Commands Reference

*   **Install Dependencies**
    ```bash
    npm install
    ```
    Retrieves all required dependencies (React 19, Vite, Tailwind CSS v4, Zustand, Zod, and React Hook Form).

*   **Launch Development Server**
    ```bash
    npm run dev
    ```
    Spins up the local development web server using Vite.
    *   **Port**: `http://localhost:3000`
    *   **Host**: Exposed on local network interfaces (`0.0.0.0`) for testing on remote devices.

*   **Compile Production Distribution Bundle**
    ```bash
    npm run build
    ```
    Compiles typescript code structures and triggers Vite to build minified, production-grade static assets. The output files are saved to the `/dist` directory.

*   **Clean Assets**
    ```bash
    npm run clean
    ```
    Deletes compiled target files (`dist/`, `server.js`) to prepare for a fresh build.

*   **Static Code Auditing (Lint & Type-Check)**
    ```bash
    npm run lint
    ```
    Runs the TypeScript compiler in dry-run mode (`tsc --noEmit`) to verify strict type safety across all components.
