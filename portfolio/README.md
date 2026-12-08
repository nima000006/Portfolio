# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

### Page transitions

Internal React Router links opt into the native same-document View Transition
API. Route modules remain lazy-loaded; the router resolves the next module before
the swap. For browser-driven, same-origin document navigations, the stylesheet
separately opts in via `@view-transition`. When the API is unsupported or the
visitor prefers reduced motion, links navigate normally without animation.
