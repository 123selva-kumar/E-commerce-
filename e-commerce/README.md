# EliteCart

A production-ready e-commerce product catalog built with HTML5, CSS3, and vanilla JavaScript.

## Features
- Responsive storefront and product catalog
- Modular JavaScript architecture
- Client-side routing with the History API
- Dynamic product loading from a JSON file
- Search, category filters, sorting, and product detail pages
- Cart with quantity controls and local storage persistence
- Accessibility and performance-oriented UI patterns

## Run locally
Open index.html in a browser, or serve the project with a static server such as:

```bash
python -m http.server 3000
```

Then visit http://localhost:3000.

## Deploy
The project is compatible with Vercel and Netlify. For SPA routing, add a rewrite rule so all paths resolve to index.html.
