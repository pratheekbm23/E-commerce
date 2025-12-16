# Quick Setup Guide - 3 Features

## 🎯 What Was Implemented

### 1️⃣ Wishlist System
- Add/remove products from wishlist
- View wishlist page with all saved products
- Heart icon button to toggle wishlist status

### 2️⃣ AI Chatbot (Gemini API)
- Floating chat widget in bottom-right corner
- AI responds to user queries about the store
- Real-time conversation interface

### 3️⃣ Coupon System
- Enter coupon codes to get discounts
- Admin can create/manage coupons in database
- Calculate and apply discounts to orders

---

## ⚡ Quick Integration Steps

### Step 1: Install & Setup Backend
```bash
npm install
```

### Step 2: Add Environment Variables
Add to `.env` file:
```
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your key from: https://makersuite.google.com/app/apikey

### Step 3: Add Coupons to Database
Using MongoDB Compass or mongosh:
```javascript
db.coupons.insertMany([
  { code: "SAVE10", discountPercentage: 10, isActive: true },
  { code: "SAVE20", discountPercentage: 20, isActive: true },
  { code: "WELCOME", discountPercentage: 15, isActive: true }
])
```

### Step 4: Update Frontend Components

#### Add Chatbot to `frontend/src/App.jsx`:
```jsx
import Chatbot from "./components/Chatbot";

export default function App() {
  return (
    <div>
      {/* ... existing code ... */}
      <Chatbot />
    </div>
  );
}
```

#### Add Wishlist Route to your Router:
```jsx
import Wishlist from "./pages/Wishlist";

// In your routes:
<Route path="/wishlist" element={<Wishlist />} />
```

#### Add Wishlist Link to Navigation:
```jsx
import { Link } from "react-router-dom";

// In your navigation/header:
<Link to="/wishlist">My Wishlist</Link>
```

#### Add WishlistButton to Product Cards:
In `frontend/src/pages/Products/ProductCard.jsx`:
```jsx
import WishlistButton from "../../components/WishlistButton";

// In ProductCard component:
<WishlistButton product={p} />
```

#### Add CouponInput to Checkout:
In your Shipping or PlaceOrder page:
```jsx
import CouponInput from "../components/CouponInput";

// In your form:
<CouponInput onApplyCoupon={(discount) => {
  // Handle discount calculation
}} />
```

### Step 5: Update Order Model (Optional but Recommended)
Add to `backend/models/orderModel.js`:
```javascript
couponCode: {
  type: String,
  default: null,
},
discountPercentage: {
  type: Number,
  default: 0,
},
discountAmount: {
  type: Number,
  default: 0,
},
```

---

## 🧪 Testing Your Features

### Test Wishlist:
1. Login as a user
2. Go to any product
3. Click the heart icon
4. Go to `/wishlist` to view saved items

### Test Chatbot:
1. Look for chat icon (bottom-right)
2. Click to open
3. Ask: "What payment methods do you accept?"
4. AI responds with helpful info

### Test Coupons:
1. Go to checkout
2. Enter coupon code: `SAVE10`
3. Click Apply
4. See 10% discount applied

---

## 📁 All New Files Created

**Backend:**
- `backend/controllers/wishlistController.js`
- `backend/controllers/couponController.js`
- `backend/controllers/chatController.js`
- `backend/routes/wishlistRoutes.js`
- `backend/routes/couponRoutes.js`
- `backend/routes/chatRoutes.js`
- `backend/models/couponModel.js`

**Frontend:**
- `frontend/src/components/Chatbot.jsx`
- `frontend/src/components/CouponInput.jsx`
- `frontend/src/components/WishlistButton.jsx`
- `frontend/src/pages/Wishlist.jsx`
- `frontend/src/redux/features/wishlist/wishlistSlice.js`
- `frontend/src/redux/features/coupon/couponSlice.js`
- `frontend/src/redux/features/chat/chatSlice.js`
- `frontend/src/redux/api/wishlistApiSlice.js`
- `frontend/src/redux/api/couponApiSlice.js`
- `frontend/src/redux/api/chatApiSlice.js`

**Configuration:**
- Updated `backend/models/userModel.js` - Added wishlist field
- Updated `backend/index.js` - Added routes
- Updated `frontend/src/redux/store.js` - Added new slices
- Updated `frontend/src/redux/api/apiSlice.js` - Added tag types
- Updated `package.json` - Added @google/generative-ai

---

## 🔌 API Endpoints Summary

### Wishlist APIs:
- `POST /api/wishlist/add` - Add to wishlist
- `POST /api/wishlist/remove` - Remove from wishlist
- `POST /api/wishlist/toggle` - Toggle wishlist status
- `GET /api/wishlist` - Get user's wishlist

### Coupon APIs:
- `POST /api/coupons/validate` - Check coupon validity
- `POST /api/coupons` - Create coupon (admin)
- `GET /api/coupons` - List coupons (admin)
- `PUT /api/coupons/:id` - Update coupon (admin)
- `DELETE /api/coupons/:id` - Delete coupon (admin)

### Chat APIs:
- `POST /api/chat/send` - Send message to AI

---

## ❓ Need Help?

See `FEATURES_IMPLEMENTATION.md` for detailed documentation on each feature!

---

**Ready to contribute to open source! 🚀**
