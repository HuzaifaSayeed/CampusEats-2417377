## Live
https://campuseats-2417377.web.app

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Vendor Credits

- Vendor 3 from Matric Number 2414121: ShaqNomNom
- Vendor 4 from Matric Number 2411147: Saruwar Faruq Cafe

- Firebase project ID: campuseats-2417377


## Offline behaviour

| Request | Handled by | Strategy | Why |
| --- | --- | --- | --- |
| App shell (HTML, JS, CSS) | Precache | Precache | Opens instantly, offline |
| Page URLs (`/`, `/vendor/:id`, `/orders`, `/cart`) | `navigateFallback` | `index.html` | Serves the cached shell so deep links open offline and React Router renders the page |
| `/__/auth/` (Google sign-in) | Denylist | Network only | Firebase Hosting handles Google sign-in on `/__/auth/`; serving `index.html` would break sign-in |
| Menu photos (links) | `menu-images` | `CacheFirst` (60 entries, 30 days) | Photos rarely change; caching saves mobile data and lets seen photos load offline |
| Order notes per item (Digit 7) | None (`localStorage`) | No SW rule | Notes are typed user data stored in `localStorage` (then sent to Firestore on checkout), not files fetched over HTTP, so no cache rule is needed |
| Firestore and Auth | Not the worker | Handled in Week 11 | Dynamic data must bypass the service worker; Firestore uses its own offline cache (enabled in Week 11) |