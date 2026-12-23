# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
Imperative DOM code requires manually selecting elements and writing step-by-step instructions to update the page whenever data changes. In React, you declaratively describe what the UI should look like for a given state, and React handles updating the DOM automatically.

2. Why must a component name start with a capital letter?
React uses the starting letter to distinguish custom components from built-in HTML tags. Lowercase names like `<div>` are treated as standard HTML elements, while capitalized names like `<Header />` tell JSX to render your component function.

3. What does a fragment <>...</> do, and why not just use a <div>?
A fragment groups multiple sibling elements together so a component can return them without adding an extra node to the DOM. Using a `<div>` instead introduces unnecessary wrapper elements that can interfere with CSS Grid or Flexbox layouts.

4. Name one benefit of splitting the UI into small components.
Breaking the UI into small components makes the code easier to read and debug while allowing parts like `VendorCard` or `MenuItemCard` to be reused without duplicating markup.


# Week 6 Reflection

1. Data Modeling: Subcollections vs. Top-Level Collections
Storing each vendor's menu as a subcollection under `vendors/{vendorId}/menu` keeps menu items grouped with their parent shop, which makes loading `2417377-aubasani-kitchen` and its eight items clean and direct whenever a student opens that vendor page. On the other hand, keeping `orders` as a top-level collection allows a student to query all of their orders across multiple vendors in a single query using `where('studentUid', '==', uid)`. Inside each order document, I saved snapshots of `vendorName` and each item's `name` and `price` inside the `items[]` array instead of only storing document references. This ensures past receipts on `OrdersPage` stay accurate even if a vendor later edits a menu price or removes an item.

2. Live Listeners, Batch Writes, and Query Sorting
Switching from Week 4's `fetch` and `localStorage` approach to Firestore `onSnapshot` listeners lets order status updates—such as moving from `Received` to `Preparing`—appear automatically on `OrdersPage` without refreshing the browser. Each custom hook returns its cleanup function inside `useEffect`, including unsubscribing from both `stopVendor()` and `stopMenu()` in `useVendor`, so listeners are detached properly when navigating away. During checkout, `placeOrders` groups cart items by `vendorId` and uses `writeBatch` so a multi-vendor cart creates separate order documents atomically in one commit. I also sorted orders by `createdAt` in JavaScript after fetching rather than combining `where` and `orderBy` in Firestore, avoiding the need to manually build a composite index.

3. Personal Feature Integration (Digit 7: Order Notes Per Item)
For my Digit 7 feature, I extended each cart line so students can enter custom preparation instructions (such as `"less ice"`) for individual items before checking out. When `placeOrders` builds the Firestore batch in `src/services/orders.js`, each line's `note` field is saved directly inside its corresponding object in the order's `items[]` array. On `OrdersPage`, the component reads `item.note` from the live order snapshot and displays it next to the item whenever a note exists. Storing the note per item rather than as a single note for the whole order makes it clear to the vendor which specific dish each instruction belongs to.


## Week 7 — Multi-Role Access, Vendor Dashboard & Firestore Security Rules

- **What was built:** Added role-based authentication (`student`, `vendor`, `admin`) synced with Firestore `/users/{uid}`, a vendor application and admin approval workflow, a live vendor dashboard (`/dashboard`) with incoming order status updates and menu management for `Aubasani Bistro` (`2417377-aubasani-kitchen`), and server-side `firestore.rules`.
- **Digit 7 Personal Feature (Per-Item Notes):** Surfaced per-item preparation notes on the vendor's incoming order cards so kitchen staff see item-level instructions in real time, and locked the `items` array in `firestore.rules` so students can only update `pickupTime` while an order is `Received`—preventing post-checkout edits to item notes or prices.
- **Key debugging lesson:** Aligning prop names (`isOpen` vs `vendorOpen`), CSS grid classes (`.grid`), and multi-argument service signatures (`placeOrders`) highlighted the importance of checking component contracts end-to-end, while testing in the Firestore Rules Playground verified that server-side `affectedKeys()` checks enforce permissions independently of the UI.

## Week 8 — Performance, Automated Testing & Firebase Hosting

### 1. Automated Tests (4.1 Tests)
I wrote 11 automated tests across four Vitest suites covering unit logic, component rendering, route protection, and my Digit 7 personal feature. In `validation.test.js`, three unit tests verify that `validateCheckout` accepts valid orders, flags empty required fields, and rejects pickup times outside opening hours (`23:15`), catching regressions if form rules change. In `MenuItemCard.test.jsx`, three React Testing Library tests confirm formatted `RM` pricing, `onAdd` click callbacks, and disabled states when `available` is `false`, preventing users from ordering sold-out items. In `ProtectedRoute.test.jsx`, two tests mock `useAuth` to verify that unauthenticated guests redirect to `/login` while signed-in users reach `/orders`. Finally, `features.test.js` runs three unit tests on `setCartItemNote` to ensure per-item notes are trimmed, whitespace-only notes normalize to empty strings, and overly long notes truncate at 120 characters.

### 2. Deployment (4.2 Deployment)
To deploy CampusEats, I installed `firebase-tools`, authenticated with `firebase login`, initialized Hosting pointing to Vite's `dist` output directory with single-page app rewrites enabled, and ran `npm run deploy` (`npm run build && firebase deploy`) to publish both the production bundle and `firestore.rules`. The live application is hosted at `https://campuseats-2417377.web.app` and verified across desktop and mobile browsers. During testing and deployment, I fixed `ProtectedRoute.jsx` to return `children ?? <Outlet />` so both direct child-wrapped routes in `App.jsx` and `<Outlet />`-based routes in Vitest render properly, and updated `CartProvider.jsx` to key `localStorage` by `user.uid` so each signed-in account maintains an isolated cart.

### 3. One Decision I Would Make Differently (4.4 One Thing I Would Change)
If I were starting Weeks 5–8 again, I would extract pure helper functions—such as `validateCheckout` in `src/validation.js` and `setCartItemNote` in `src/features.js`—into standalone modules from the start rather than embedding them inside UI components. Keeping validation and data sanitization coupled inside JSX components made them harder to reuse and required refactoring before writing unit tests in Week 8. Separating pure functions early also makes it much easier to keep client validation rules aligned with server-side `firestore.rules`.

### Week 10 Reflection

Switching from Week 9's hand-written `sw.js` to Workbox through `vite-plugin-pwa` clicked once I inspected `dist/sw.js` and the 12 precached entries in DevTools. Instead of only caching lazy-loaded pages after someone visits them and bumping cache version strings by hand, Workbox automatically precaches `DashboardPage`, `AdminPage`, and `SeedPage` with hashes, cleans up old caches, and holds updates behind the `A new version is available.` prompt so a user won't lose their cart halfway through ordering.

The most useful thing I ran into was my group project showing up on `http://localhost:4173`. Seeing the old worker stuck as `- deleted` with the new one waiting taught me that service workers and Cache Storage are scoped by origin (host + port), not folder—so unregistering only finishes once every open tab (`Clients`) is closed and Cache Storage is cleared. Running the group app on `--port 4174` locally will avoid that collision going forward. It also cleared up how caching fits each data type: `menu-images` stays empty until an actual `<img>` request happens, and my Digit 7 order notes stay in `localStorage` as typed data rather than fetched files, so they don't need a service worker rule. Going into Week 11, the next gap to close is Firestore offline persistence so menus and orders load offline too, not just the app shell.