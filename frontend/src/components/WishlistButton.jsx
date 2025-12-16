import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useToggleWishlistMutation } from "../redux/api/wishlistApiSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../redux/features/wishlist/wishlistSlice";
import { FiBookmark } from "react-icons/fi";
import { toast } from "react-toastify";

export default function WishlistButton({ product }) {
  const [toggleWishlist] = useToggleWishlistMutation();
  const dispatch = useDispatch();
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const [isLoading, setIsLoading] = useState(false);

  const isInWishlist = wishlistItems.some((item) => item._id === product._id);

  const handleToggleWishlist = async () => {
    setIsLoading(true);
    try {
      const result = await toggleWishlist(product._id).unwrap();

      if (result.isInWishlist) {
        dispatch(addToWishlist(product));
        toast.success("Added to wishlist", {
          position: toast.POSITION.TOP_RIGHT,
          autoClose: 2000,
        });
      } else {
        dispatch(removeFromWishlist(product._id));
        toast.info("Removed from wishlist", {
          position: toast.POSITION.TOP_RIGHT,
          autoClose: 2000,
        });
      }
    } catch (error) {
      toast.error("Error updating wishlist", {
        position: toast.POSITION.TOP_RIGHT,
        autoClose: 2000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggleWishlist}
      disabled={isLoading}
      className={`p-2 rounded-full transition absolute bottom-3 left-3 ${
        isInWishlist
          ? "text-red-500 bg-red-900/30"
          : "text-gray-400 hover:text-red-500 hover:bg-red-900/20"
      }`}
      title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
    >
      <FiBookmark
        size={24}
        fill={isInWishlist ? "currentColor" : "none"}
        stroke="currentColor"
      />
    </button>
  );
}
