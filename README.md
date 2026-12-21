# Tomato – Food Delivery App

A responsive food-ordering website for a restaurant called Tomato. Browse the menu by category, add dishes to the cart and place an order.

**Live demo:** https://aishwarya27maiya.github.io/Restaurant/

![Tomato home page](docs/screenshot.png)

## Features

- **Menu by category:** pick a category (salads, rolls, desserts and more) to filter the dishes; pick it again to show everything.
- **Cart:** add or remove dishes from the menu or the cart, with live quantities, a subtotal, a delivery fee and the total.
- **Checkout form:** delivery details with required fields, next to the order summary.
- **Sign-in popup** and an app download section.
- **Responsive layout** for phones, tablets and desktops.
- Cart state is shared across pages with **React Context**.

## Built with

React, React Router, React Context, JavaScript, HTML, CSS, Vite. Deployed to GitHub Pages.

## Run it locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run deploy   # publish the build to GitHub Pages
```

## Project structure

```
src/
  App.jsx               routes: home, cart, place order
  context/StoreContext  cart state shared across pages
  components/           Nav, Header, Menu, FoodDisplay, FoodItems, AppDownload, Footer, LoginPopup
  pages/                home, cart, placeOrder
  assets/assets.js      menu categories, dishes and images
```
