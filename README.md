# CraveAdda — Pre-Order & Token System

CraveAdda is a single-page web app that lets students pre-order food from a campus canteen (currently serving **Mayuri's**), skip the physical queue, and pick up their order using a numbered token. It also gives vendors a live order queue to manage, and gives admins a dashboard with sales insights and simple demand prediction.

The entire app — UI, state, and mock "database" — lives in one self-contained HTML file with vanilla JavaScript. There is no backend; all data is held in memory and resets on page reload.

---

## ✨ Features

### 🎓 Student
- Login with name and college ID
- Browse a categorized menu (Tandoor Snacks, Paneer Curry, Dal & Rice, Breads, Chinese, Pasta, Pizza, Sandwiches, Momos, Rolls, Kulcha & Bhatura, Beverages)
- Add items to cart with live stock limits and low-stock warnings
- See smart "People also ordered" recommendations based on cart contents
- Choose a pickup slot (15-minute intervals, 12:30 PM – 8:30 PM) with live slot capacity and automatic suggestions when a slot is nearly full
- See an estimated wait time, calculated from queue length × item prep time
- Pay online (simulated) or at the counter
- Get a printable-style **token chit** with order details
- Track order status in real time: **Order Placed → Preparing → Ready → Collect Now**

### 🧑‍🍳 Vendor
- Login with a vendor ID
- View all active orders as order chits, sorted by time placed
- See payment method (Paid Online / Pay at Counter) per order
- Advance each order through its lifecycle with one click: Accept → Mark Ready → Mark Delivered
- Dashboard auto-refreshes to reflect new incoming orders

### 📊 Admin
- Login with an admin ID
- Live stats: total orders, average wait time, peak pickup hour, online vs. counter payment split
- Popular items chart (by quantity ordered)
- Orders-by-pickup-slot breakdown
- Simple demand prediction for a sample item (Veg Classic Burger) based on a 7-day trend
- Stock alerts showing items running low, with an estimated "time left" based on current order queue

---

## 🛠️ Tech Stack

- **Plain HTML, CSS, and JavaScript** — no frameworks, no build step
- Custom CSS design system using CSS variables (paper/mustard/brick/steel/leaf palette, `Bitter` + `Inter` + `IBM Plex Mono` fonts)
- App-wide state managed via a single `state` object and a `DB` object acting as an in-memory data store
- Event delegation (`data-action` attributes) instead of individual listeners for all interactive elements
- Hash-free single-page navigation via a `view` state and a `render()` function that re-draws the DOM

---

## 📂 Project Structure

Everything is contained in one file:

```
index.html      # Markup, styles, and all application logic
```

Key sections inside the script:

| Section | Purpose |
|---|---|
| `generateSlots()` | Builds the list of pickup time slots |
| `DB` | Mock database: menu items, orders, token counter, slot capacity, recommendations, demand history |
| `state` | Current UI state: active view, logged-in role, cart, selected slot, etc. |
| Helper functions | Cart totals, wait-time estimation, slot availability, order status helpers |
| Action functions | Login handlers, cart updates, slot selection, payment, order placement, vendor status updates |
| `render()` + `view*()` functions | Renders the correct screen based on `state.view` |

---

## ⚙️ How Core Logic Works

**Estimated Wait Time**
```
wait = max over cart items of: (queue length for that item × prep time) + prep time
```
Queue length is the number of currently active (non-delivered) orders containing that item.

**Pickup Slots**
Each slot has a fixed capacity (`DB.slotCapacity`). Once a slot reaches capacity it's marked "Nearly Full," and the app suggests the next open slot automatically.

**Stock Alerts**
Items are flagged when stock drops to 12 or below. If there's an active queue for that item, the app estimates minutes remaining until stock runs out based on order pace and prep time.

**Demand Prediction**
Uses the last 7 days of order history for a sample item and projects the next day's demand from the average day-over-day change.

---

## 🚀 Running the App

No installation or server required.

1. Save the file as `index.html`
2. Open it directly in any modern browser

To reset all demo data (orders, stock levels, token counter), simply reload the page.

---

## 🧭 Roles at a Glance

| Role | Login | Landing View After Login |
|---|---|---|
| Student | Name + College ID | Menu → Cart → Slot → Payment → Token Tracking |
| Vendor | Vendor ID | Live order queue |
| Admin | Admin ID | Stats, popular items, demand prediction, stock alerts |

> Note: Login is for demo/role-selection purposes only — no authentication or password validation is performed against a real backend.

---

## 📌 Known Limitations (Demo Scope)

- All data is in-memory only; nothing persists after a page refresh
- Payment is simulated — no real transactions occur
- Single vendor/menu ("Mayuri's") is hardcoded; multi-vendor support is not implemented
- No real-time sync across multiple browser tabs/devices — each tab has its own state

---

## 🗺️ Possible Next Steps

- Persist orders and stock to a real backend/database
- Add real authentication for students, vendors, and admins
- Support multiple vendors/stalls with separate menus and queues
- Push notifications (instead of polling) when an order becomes Ready
- Replace the simple trend-based demand prediction with a proper forecasting model
