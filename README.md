# Alamgeer Cloth Shop: website (front end)

A front-end-only shop website for **Alamgeer Cloth Shop, NLI Market, Gilgit, Gilgit-Baltistan, Pakistan**.
It is built with React, Vite, Tailwind CSS v4 and Lucide icons. There is no backend, login or payment: products are static data and the cart is saved in the browser (localStorage).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Live site and deploys

- Live: https://alamgeer-cloth-shop.vercel.app
- The Vercel project is linked to this GitHub repository: every push to `main` deploys to the live site automatically.

## Where to edit things

| What | File |
| --- | --- |
| Address, phones, WhatsApp, opening hours, map, social links | `src/config/site.js` (taken from the shop's Google listing and signboard; **Facebook/Instagram links are still placeholders**) |
| Real shop photos | `public/images/shop/` and `SHOP_PHOTOS` in `src/data/products.js` |
| Products, prices (PKR), images, sizes, colours | `src/data/products.js` |
| Homepage category cards | `CATEGORY_CARDS` in `src/data/products.js` |
| Colours and fonts | `@theme` block in `src/index.css` |

Images are Unsplash photos referenced by id (`photo-…`). To change one, paste a new Unsplash photo id into `products.js`.

## Structure

```
src/
  components/  Navbar, Hero, CategorySection, ProductCard, ProductSection, Cart (drawer),
               Footer, PromoBanner, Features, Toast, BackToTop, PageHeader, Logo, ...
  pages/       Home, Products, ProductDetail, About, Contact, NotFound
  context/     CartContext (cart state, localStorage, toast)
  data/        products.js
  config/      site.js
  App.jsx, main.jsx, index.css
```

## Notes

- Checkout is a demo: "Proceed to Checkout" only shows a message.
- The contact form validates input and shows a success message, but sends nothing.
- The Contact page shows a Google map at the shop's coordinates, plus a link to the shop's Google Maps listing.
- Routing uses `BrowserRouter`. If you host on a static host, configure it to serve `index.html` for all paths (or switch to `HashRouter` in `src/main.jsx`).
