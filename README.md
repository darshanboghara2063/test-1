# E-Commerce Application (MERN + React Native)

This application is built with a React Native (Expo) frontend and a Node.js, Express & MongoDB backend, designed based on the Figma user interface.

## Project Structure

```text
test-1/
├── backend/
│   ├── models/
│   │   └── Product.js       # Product Schema and Mongoose Model
│   ├── package.json         # Backend dependencies & scripts
│   └── server.js            # Express server & DB connection/seeding
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── BagScreen.js     # Bag Screen (Empty & Filled States)
    │   │   ├── FilterModal.js   # Filter panel (Category & Gender)
    │   │   ├── ProductCard.js   # Product card component
    │   │   └── SortModal.js     # Sort bottom sheet
    │   ├── store/
    │   │   ├── bagSlice.js      # Redux Toolkit slice with AsyncStorage saving
    │   │   └── index.js         # Store configuration
    │   └── App.js               # Main screen containing catalog, search, and navigation
    ├── app.json
    ├── index.js
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB instance running locally at `mongodb://localhost:27017`
- Expo Go app installed on your physical mobile device, or an Android/iOS emulator configured.

### 1. Run the Backend Server
Go to the backend directory, install packages, and start the development server:
```bash
cd backend
npm install
npm run dev
```
On startup, the server automatically connects to MongoDB `test-1` and seeds products dynamically from the Fakestore API (`https://fakestoreapi.com/products`) into the local `product` collection if empty.

*Note: React Native Android emulator defaults to fetching from `http://10.0.2.2:5000` (which redirects to your machine's localhost).*

### 2. Run the React Native (Expo) Client
Go to the frontend directory, install packages, and start the development client:
```bash
cd ../frontend
npm install
npx expo start -c
```

- To test on a **physical device**: Scan the QR code shown in the terminal using the Expo Go app. Ensure your phone and computer are connected to the same Wi-Fi network.
- To test on **Android Emulator**: Press `a` in the terminal.
- To test on **iOS Simulator**: Press `i` in the terminal.

### 3. How to Sync Database with Fakestore API
If your local database already has mock data and you want to clean it and pull fresh products from the Fakestore API:
```bash
# In PowerShell / Command Prompt / Terminal
curl -X POST http://localhost:5000/api/seed
```
This drops the `product` collection and inserts the 20 Mapped products from `https://fakestoreapi.com/products`.
