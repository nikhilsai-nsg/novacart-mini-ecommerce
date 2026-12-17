# NovaCart — Mini E-Commerce Storefront

NovaCart is a clean, responsive, beginner-friendly e-commerce storefront built entirely with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks, build steps, or backend required).

## Features

- **Dynamic Product Catalog**
  - 10 curated sample products stored in a structured JavaScript array (`PRODUCTS` in `script.js`) with `id`, `name`, `category`, `price`, `image`, `description`, `rating`, `reviews`, and `badge`.
  - Live category filtering (`All`, `Audio`, `Wearables`, `Workspace`, `Accessories`) with dynamic item counts.
  - Real-time search across product names, categories, and descriptions, plus a quick-clear button.
  - Sorting by Featured, Price (Low to High / High to Low), and Highest Rated.
  - Helpful empty-search state with one-click filter reset and subtle initial skeleton loading state.

- **Persistent Shopping Cart**
  - Slide-over cart drawer with live badge count and free-shipping progress tracker (free express shipping at `$150+`).
  - Automatic duplicate prevention: adding an existing item increments its quantity instead of adding a duplicate row.
  - Quantity `+` / `−` controls (clamped between `1` and `99`), individual item removal, and `Clear Cart` action.
  - Automatic subtotal, shipping, and estimated total calculation.
  - Useful empty-cart state with a `Browse Products` action.
  - Full `localStorage` persistence (`novacart_cart_v1`) with defensive JSON parsing and product rehydration.

- **Checkout Preview & Validation**
  - Polished modal displaying selected items, quantities, unit/line prices, subtotal, shipping, and final total.
  - Simulated customer details form (`Full Name`, `Email Address`, `Shipping Address`) with client-side validation and accessible inline error messages.
  - Simulated **Place Demo Order** confirmation screen with a generated order reference (`#NC-XXXXXX`), itemized summary, and automatic cart reset (no real payments or card details collected).

- **Accessibility & UX**
  - Responsive layout tailored for desktop, tablet, and mobile viewports.
  - Close cart drawer or checkout modal via close button (`×`), backdrop click, or the `Escape` key.
  - Semantic landmarks, `aria-live` announcements, focus restoration, and `prefers-reduced-motion` support.

## Project Structure

```text
nova cart/
├── index.html          # Semantic HTML5 layout, cart drawer, and checkout modal
├── style.css           # Design tokens, responsive grid, drawer, modal, and animations
├── script.js           # Product data, catalog rendering, cart logic, storage, and checkout
├── assets/
│   └── images/         # Local studio product imagery (.jpg)
├── README.md           # Project documentation
└── .gitignore          # Git ignore rules
```

## Getting Started

1. Clone or download the project folder.
2. Open `index.html` directly in your browser, or serve the folder using any static server:
   - **VS Code Live Server**, or
   - **XAMPP** (`http://localhost/nova%20cart/`), or
   - **Python**: `python -m http.server 8080` and visit `http://localhost:8080`.

## Notes & Limitations

- Product inventory, pricing, and checkout are simulated on the client side using in-memory JavaScript data and `localStorage`.
- No real payment processing, user authentication, or backend order storage is included.
