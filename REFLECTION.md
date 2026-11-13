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
