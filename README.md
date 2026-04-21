# 🍽️ Courtify

A modern food ordering mobile application built with **React Native** and **Expo Router**. Browse restaurants, explore menus, add items to your cart, and place orders — all in a clean, intuitive interface.

---

## ✨ Features

- **Restaurant Listings** — Browse a curated list of restaurants with ratings, delivery times, and hero images.
- **Menu Browsing** — View categorized menus with category filters, food images, and prices.
- **Cart Management** — Add/remove items with quantity controls and a real-time sticky cart bar.
- **Order Placement** — Review your cart, see the total, and place orders seamlessly.
- **Tab Navigation** — Bottom tab bar with Home and Cart screens for quick access.
- **File-based Routing** — Powered by Expo Router for clean, scalable navigation.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React Native](https://reactnative.dev/) | Cross-platform mobile UI |
| [Expo SDK 54](https://expo.dev/) | Development framework & tooling |
| [Expo Router v6](https://docs.expo.dev/router/introduction/) | File-based navigation |
| [React Navigation](https://reactnavigation.org/) | Bottom tabs & stack navigation |
| [React Context API](https://react.dev/reference/react/createContext) | Global cart state management |
| [EAS Build](https://docs.expo.dev/build/introduction/) | Cloud builds for Android & iOS |

---

## 📂 Project Structure

```
Courtify/
├── app/                    # Expo Router screens
│   ├── (tabs)/             # Tab navigator group
│   │   ├── _layout.jsx     # Tab bar configuration
│   │   ├── index.jsx       # Home screen (restaurant list)
│   │   └── cart.jsx         # Cart screen
│   ├── _layout.jsx          # Root layout
│   └── menu.jsx             # Menu screen (per restaurant)
├── screens/
│   └── Menu.jsx             # Menu component with category filters
├── context/
│   └── CartContext.js        # Cart state management (Context + hooks)
├── data/
│   └── restaurantData.js     # Restaurant & menu data
├── assets/                   # Images, icons, splash screen
├── app.json                  # Expo app configuration
├── eas.json                  # EAS Build profiles
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/go) app on your phone (for testing)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/Courtify.git
   cd Courtify
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npx expo start
   ```

4. **Run on your device**

   - Scan the QR code with **Expo Go** (Android) or the Camera app (iOS).
   - Or press `a` for Android emulator / `i` for iOS simulator.

---

## 📱 Building for Production

This project uses **EAS Build** for generating native binaries.

```bash
# Build an APK for Android (preview)
eas build -p android --profile preview

# Build an App Bundle for Android (production)
eas build -p android --profile production

# Build for iOS
eas build -p ios --profile production
```

---

## 🧩 Key Components

### CartContext
Global state management using React Context API with memoized callbacks for optimal performance:
- `addToCart(item)` — Add an item or increment its quantity
- `removeFromCart(item)` — Decrement quantity or remove from cart
- `clearCart()` — Empty the entire cart
- `getItemQty(itemId)` — Get the current quantity of an item
- `totalItems` / `totalPrice` — Computed cart totals

### Restaurant Data
All restaurant and menu data is stored in `data/restaurantData.js` with the following structure:
- **6 restaurants** — McDonald's, KFC, Domino's, Biryani House, Pizza Palace, Burger Hub
- Each restaurant has a categorized menu (Burgers, Sides, Drinks, Desserts, etc.)

---

## 📄 License

This project is private and not licensed for public distribution.

---

