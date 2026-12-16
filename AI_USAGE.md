# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- none

## Week 2
- none

## Week 3
- Tool(s): Gemini
- What I asked for:
  - Fixes for Git repository errors (removing a duplicate nested `campuseats` subfolder and managing tags)[cite: 13, 14, 16].
  - Complete Week 3 React implementation: data fetching with `useEffect` in `App.jsx`, loading/error states in `Status.jsx`, `CartPage.jsx`, and form validation in `CheckoutForm.jsx`[cite: 51, 52, 53, 54, 55, 56].
  - Personal Feature 7 implementation (controlled textarea for item-level order notes in the cart) and expanding `public/api/vendors.json` to 8 menu items[cite: 51, 57].
- What I kept, changed or rejected, and why:
  - Kept all generated React components, `useEffect` cleanup handling, form validation logic, and CSS styles[cite: 49, 52, 55, 56].
  - Updated all vendor and menu item IDs to use my matric number prefix (`2417377`) to avoid key collisions[cite: 51].
- One thing the AI got wrong and how I fixed it:
  - Running `git rm -r campuseats` failed with `fatal: pathspec 'campuseats' did not match any files` because untracked files (`node_modules`) inside the subfolder were locked on disk[cite: 15, 16]. I fixed it by manually deleting the inner subfolder via Windows File Explorer before staging and committing.

## Week 4
- Tool(s): Gemini
- What I asked for:
  - Code review and verification of Week 4 components, custom hooks, context, and routes[cite: 61, 72, 88].
  - Bug fixes for vendor card route matching (`/vendor/:id`) and header `NavLink` active styling[cite: 72, 77, 108].
  - Feature 7 implementation to save and render item-level order notes on the `/orders` page.
- What I kept, changed or rejected, and why:
  - Kept all custom hooks (`useLocalStorage`, `useVendors`, `useCart`), `CartProvider`, and page components[cite: 63, 64, 67, 68].
  - Fixed route path mismatch in `VendorCard.jsx` to resolve 404 navigation errors[cite: 72, 77, 108].
- One thing the AI got wrong and how I fixed it:
  - `VendorCard.jsx` linked to `/vendors/:id` instead of `/vendor/:id`[cite: 108]. Updated the route string in `VendorCard.jsx` to match the exact route path defined in `App.jsx`[cite: 72, 77].


  ## Week 5

- **Date:** 14 November 2026
- **Tool:** Gemini
- **Questions / Prompts Used:**
  - Asked how to structure `AuthProvider` and `ProtectedRoute` in React Router so `/cart` redirects logged-out users to `/login` and returns them to `/cart` after signing in.
  - Asked why Firebase threw `auth/api-key-not-valid` during registration and checked how Vite reads `VITE_FIREBASE_*` variables from `.env.local`.
  - Asked how to separate my Week 5 authentication commit and `week-5` tag cleanly from my Week 6 Firestore files.
- **How I Verified and Adapted It:**
  - Wrote `authErrors.js`, `AuthProvider.jsx`, `LoginPage.jsx`, and `RegisterPage.jsx` using my existing CSS classes, fixed the API key entry in `.env.local`, and verified registration, Email/Password login, Google sign-in, and `/cart` redirects locally before tagging `week-5`.

## Week 6

- **Date:** 14 November 2026
- **Tool:** Gemini
- **Questions / Prompts Used:**
  - Asked why clicking "Add to cart" on `VendorPage.jsx` was not triggering updates and why the `All vendors` back link lost its green styling after refactoring the page.
  - Asked for a quick review of `useVendor.js` and `orders.js` to confirm both `onSnapshot` listeners were cleaned up on unmount and that my Digit 7 `note` field mapped properly into `items[]`.
- **How I Verified and Adapted It:**
  - Passed `onAdd={addToCart}` to `MenuList` and restored `<main className="container">` on `VendorPage.jsx` and `OrdersPage.jsx`.
  - Seeded `2417377-aubasani-kitchen` into Firestore, placed a test order with an item note (`"less ice"`), and verified live `Preparing` status updates, pickup time edits, and order cancellation in the Firebase Console.

  ## Week 7

- **Tools used:** Gemini
- **How AI assisted:** Debugged prop/CSS mismatches (`MenuList` and `MenuItemCard`), aligned `placeOrders` parameter handling in `src/services/orders.js`, structured `firestore.rules` `affectedKeys()` constraints for vendor status updates and student `pickupTime` edits, and guided Rules Playground test cases.
- **Verification:** Tested student, vendor, and admin user flows locally against live Firestore, verified real-time order status transitions across two browser sessions, and validated allow/deny rules in the Firebase Rules Playground.

## Week 8

- **Tools used:** Gemini
- **How AI assisted:** Guided `memo`, `useCallback`, `useMemo`, and `React.lazy` code-splitting setup; helped structure Vitest and React Testing Library suites for `validateCheckout`, `MenuItemCard`, `ProtectedRoute`, and Digit 7 per-item note sanitization (`src/features.js`); diagnosed the `ProtectedRoute` `<Outlet />` test failure and per-user `CartProvider` storage isolation; and walked through `firebase.json` SPA rewrites and Firebase Hosting deployment.
- **What I kept or changed:** Kept the pure note-sanitization helpers in `src/features.js`, the mocked `useAuth` pattern in `ProtectedRoute.test.jsx`, and the `UserCartProvider` keyed by `user.uid` in `CartProvider.jsx`; adjusted `Header.jsx` and `.badge` CSS so the cart count pill only renders when items are in the cart.
- **One thing the AI got wrong:** Initially assumed `ProtectedRoute.jsx` rendered `<Outlet />` exclusively and assumed `Header.jsx` was rendered directly inside `Layout.jsx`, whereas `App.jsx` passes `children` to `ProtectedRoute` and `Layout.jsx` delegates the navbar to `Header.jsx`; I updated `ProtectedRoute.jsx` to support `children ?? <Outlet />` and connected `CartContext` directly inside `Header.jsx`.

## Week 9 — App Shell, Web App Manifest & Service Worker

- **Tools used:** Gemini
- **What I asked:**
  - How to implement Lab 9 Part B (Steps B1–B5) on my Week 8 CampusEats repo: `public/manifest.webmanifest`, `index.html`, a hand-written `public/sw.js`, `src/registerSW.js`, `src/hooks/useInstallPrompt.js`, `src/components/Header.jsx`, and `firebase.json`.
  - How to add my Digit 7 personal feature shortcut (`"My cart"` opening `/cart` with per-item order notes preserved across app restarts) and verify the PWA in Chrome DevTools and on my phone.
- **What I kept or changed:**
  - **Kept:** The `manifest.webmanifest` fields and `"My orders"` / `"My cart"` shortcuts, the `public/sw.js` lifecycle handlers (`install` caching the shell and hashed `/assets/`, `activate` deleting old caches, `fetch` using network-first for navigation and cache-first for static files while ignoring `/__/` and external Firebase origins), production-only registration in `src/registerSW.js`, the `useInstallPrompt` hook, and the `Cache-Control: no-cache` header for `/sw.js` in `firebase.json`.
  - **Changed / Adapted:** Replaced the initial component snippet with one tailored to my individual Week 8 `Header.jsx` (which uses `CartContext` directly rather than a `useCart` hook) and placed the extracted `CampusEats_Icons.zip` files into `public/icons/`.
- **One thing the AI got wrong:**
  - Because `firebase.json` was missing from my first file upload, the AI initially referenced my `src/firebase.js` project config and tailored `Header.jsx` to a different repo version until I re-uploaded my actual root `firebase.json` and individual Week 8 starter files.