import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useValidateCouponMutation } from "../redux/api/couponApiSlice";
import { applyCoupon, removeCoupon } from "../redux/features/coupon/couponSlice";
import { FiCheck, FiX } from "react-icons/fi";

export default function CouponInput({ onApplyCoupon }) {
  const [couponCode, setCouponCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [validateCoupon, { isLoading }] = useValidateCouponMutation();
  const dispatch = useDispatch();
  const { couponCode: appliedCoupon } = useSelector((state) => state.coupon);

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!couponCode.trim()) {
      setError("Please enter a coupon code");
      return;
    }

    try {
      const result = await validateCoupon(couponCode).unwrap();
      dispatch(applyCoupon(result));
      setSuccess(`Coupon applied! ${result.discountPercentage}% discount`);
      setCouponCode("");
      
      if (onApplyCoupon) {
        onApplyCoupon(result.discountPercentage);
      }
    } catch (err) {
      setError(err?.data?.message || "Invalid coupon code");
      dispatch(removeCoupon());
    }
  };

  const handleRemoveCoupon = () => {
    dispatch(removeCoupon());
    setCouponCode("");
    setError("");
    setSuccess("");
    if (onApplyCoupon) {
      onApplyCoupon(0);
    }
  };

  if (appliedCoupon) {
    return (
      <div className="rounded-lg p-4 border border-[#2a2a2a] bg-[#1A1A1A] text-[#E5E5E5]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FiCheck className="text-green-400" size={20} />
            <div>
              <p className="font-semibold text-[#E5E5E5]">Coupon Applied</p>
              <p className="text-sm text-[#BEBEBE]">Code: {appliedCoupon}</p>
            </div>
          </div>
          <button
            onClick={handleRemoveCoupon}
            className="text-red-400 hover:text-red-300"
          >
            <FiX size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg p-4 border border-[#2a2a2a] bg-[#1A1A1A]">
      <form onSubmit={handleApplyCoupon}>
        <label className="block text-sm font-semibold text-[#E5E5E5] mb-3">
          Have a coupon code?
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
            placeholder="Enter coupon code"
            className="flex-1 px-4 py-2 border border-[#2a2a2a] rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 bg-[#0F0F0F] text-[#E5E5E5] placeholder-[#9A9A9A]"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-lg transition disabled:opacity-50"
          >
            {isLoading ? "Validating..." : "Apply"}
          </button>
        </div>

        {error && (
          <div className="mt-2 p-3 border border-red-700 bg-red-900/20 text-red-300 rounded">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-2 p-3 border border-green-700 bg-green-900/20 text-green-300 rounded">
            {success}
          </div>
        )}
      </form>
    </div>
  );
}
