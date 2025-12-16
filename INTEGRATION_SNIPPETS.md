# Integration Code Snippets

Copy and paste these code snippets to integrate the features into your existing components.

---

## 1. Add Chatbot to App.jsx

```jsx
// At the top of App.jsx
import Chatbot from "./components/Chatbot";

export default function App() {
  return (
    <div>
      {/* ... your existing routes and components ... */}
      
      {/* Add this at the end, before closing div */}
      <Chatbot />
    </div>
  );
}
```

---

## 2. Add Wishlist Route (Router Setup)

```jsx
// In your main routing file or App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Wishlist from "./pages/Wishlist";

// Inside your Routes:
<Route path="/wishlist" element={<Wishlist />} />
```

---

## 3. Add Wishlist Link to Header/Navigation

```jsx
// In your Header.jsx or Navigation.jsx
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav>
      {/* ... existing navigation items ... */}
      
      <Link to="/wishlist" className="nav-link">
        <span>❤️</span> My Wishlist
      </Link>
    </nav>
  );
}
```

---

## 4. Add WishlistButton to ProductCard

```jsx
// In frontend/src/pages/Products/ProductCard.jsx
import WishlistButton from "../../components/WishlistButton";

const ProductCard = ({ p }) => {
  return (
    <div className="max-w-sm relative bg-[#1A1A1A] rounded-lg">
      <section className="relative">
        <Link to={`/product/${p._id}`}>
          <img
            className="cursor-pointer w-full"
            src={p.image}
            alt={p.name}
            style={{ height: "170px", objectFit: "cover" }}
          />
        </Link>
        
        {/* Add WishlistButton here */}
        <div className="absolute top-3 right-3">
          <WishlistButton product={p} />
        </div>
        
        <HeartIcon product={p} />
      </section>

      {/* ... rest of ProductCard ... */}
    </div>
  );
};

export default ProductCard;
```

---

## 5. Add CouponInput to Shipping/PlaceOrder Page

```jsx
// In your Shipping.jsx or PlaceOrder.jsx component
import CouponInput from "../components/CouponInput";
import { useSelector } from "react-redux";

export default function Shipping() {
  const { couponCode, discountPercentage } = useSelector(
    (state) => state.coupon
  );

  const handleApplyCoupon = (discount) => {
    // Update your UI or state based on discount
    console.log("Coupon applied with", discount, "% discount");
  };

  return (
    <div>
      {/* ... existing form fields ... */}

      {/* Add CouponInput */}
      <div className="mt-6">
        <CouponInput onApplyCoupon={handleApplyCoupon} />
      </div>

      {/* Show coupon info if applied */}
      {couponCode && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded">
          <p className="text-green-700">
            Coupon Applied: <strong>{couponCode}</strong>
            <br />
            Discount: <strong>{discountPercentage}%</strong>
          </p>
        </div>
      )}

      {/* ... rest of component ... */}
    </div>
  );
}
```

---

## 6. Calculate Order Total with Coupon (PlaceOrder Component)

```jsx
// In your PlaceOrder.jsx
import { useSelector } from "react-redux";

export default function PlaceOrder() {
  const cart = useSelector((state) => state.cart);
  const { couponCode, discountPercentage } = useSelector(
    (state) => state.coupon
  );

  // Calculate totals
  const itemsPrice = cart.cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const taxPrice = (itemsPrice * 0.1).toFixed(2); // 10% tax
  const shippingPrice = 50; // Fixed shipping

  // Calculate discount
  const discountAmount = discountPercentage
    ? (itemsPrice * discountPercentage) / 100
    : 0;

  const totalPrice =
    parseFloat(itemsPrice) +
    parseFloat(taxPrice) +
    shippingPrice -
    discountAmount;

  return (
    <div>
      <h2>Order Summary</h2>
      
      <div className="bg-gray-50 p-4 rounded">
        <div className="flex justify-between mb-2">
          <span>Items:</span>
          <span>${itemsPrice.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between mb-2">
          <span>Tax (10%):</span>
          <span>${taxPrice}</span>
        </div>
        
        <div className="flex justify-between mb-2">
          <span>Shipping:</span>
          <span>${shippingPrice.toFixed(2)}</span>
        </div>

        {/* Show discount if coupon applied */}
        {couponCode && (
          <div className="flex justify-between mb-2 text-green-600">
            <span>Discount ({discountPercentage}%):</span>
            <span>-${discountAmount.toFixed(2)}</span>
          </div>
        )}
        
        <hr className="my-3" />
        
        <div className="flex justify-between font-bold text-lg">
          <span>Total:</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>

      {/* ... rest of component ... */}
    </div>
  );
}
```

---

## 7. Create Sample Coupons in MongoDB

```javascript
// Run this in MongoDB Compass or mongosh
db.coupons.insertMany([
  {
    code: "WELCOME",
    discountPercentage: 15,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    code: "SAVE10",
    discountPercentage: 10,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    code: "SAVE20",
    discountPercentage: 20,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    code: "SUMMER25",
    discountPercentage: 25,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    code: "HOLIDAY",
    discountPercentage: 30,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);
```

---

## 8. Update Order Model (Optional)

```javascript
// Add this to backend/models/orderModel.js inside orderSchema

// Find the section with other price fields and add:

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

## 9. Save Coupon Info in Order (PlaceOrder Controller)

```javascript
// In your orderController.js createOrder function

const createOrder = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    couponCode,
    discountPercentage,
    discountAmount,
  } = req.body;

  const order = new Order({
    orderItems,
    user: req.user._id,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    couponCode: couponCode || null,
    discountPercentage: discountPercentage || 0,
    discountAmount: discountAmount || 0,
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});
```

---

## 10. Protected Route for Wishlist (Optional)

If you want to ensure only authenticated users can access wishlist:

```jsx
// In your router setup
import PrivateRoute from "./components/PrivateRoute";
import Wishlist from "./pages/Wishlist";

<Route element={<PrivateRoute />}>
  <Route path="/wishlist" element={<Wishlist />} />
</Route>
```

---

## 11. Add Wishlist Count to Header

```jsx
// In your Header.jsx
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Header() {
  const { wishlistItems } = useSelector((state) => state.wishlist);

  return (
    <nav>
      {/* ... other nav items ... */}
      
      <Link to="/wishlist" className="relative">
        <span>❤️</span> My Wishlist
        {wishlistItems.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {wishlistItems.length}
          </span>
        )}
      </Link>
    </nav>
  );
}
```

---

## 12. Environment Variables (.env)

```
# Database
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname

# JWT
JWT_SECRET=your_super_secret_jwt_key_here

# PayPal
PAYPAL_CLIENT_ID=your_paypal_client_id

# Gemini API (NEW)
GEMINI_API_KEY=your_gemini_api_key_from_google

# Server
PORT=5000
```

---

## Notes:
- All code is ready to copy-paste
- Adjust CSS classes to match your project's styling
- Make sure to restart the backend after adding GEMINI_API_KEY to .env
- Test each feature individually before combining
