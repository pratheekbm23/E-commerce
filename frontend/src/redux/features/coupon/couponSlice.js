import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  couponCode: "",
  discountPercentage: 0,
  discountAmount: 0,
};

const couponSlice = createSlice({
  name: "coupon",
  initialState,
  reducers: {
    applyCoupon: (state, action) => {
      const { code, discountPercentage } = action.payload;
      state.couponCode = code;
      state.discountPercentage = discountPercentage;
    },
    setDiscountAmount: (state, action) => {
      state.discountAmount = action.payload;
    },
    removeCoupon: (state) => {
      state.couponCode = "";
      state.discountPercentage = 0;
      state.discountAmount = 0;
    },
  },
});

export const { applyCoupon, setDiscountAmount, removeCoupon } =
  couponSlice.actions;

export default couponSlice.reducer;
