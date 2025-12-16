import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useGetWishlistQuery, useRemoveFromWishlistMutation } from "../redux/api/wishlistApiSlice";
import { setWishlist, removeFromWishlist as removeWishlistItem } from "../redux/features/wishlist/wishlistSlice";
import { FiTrash2, FiArrowLeft, FiShoppingCart } from "react-icons/fi";

export default function Wishlist() {
  const dispatch = useDispatch();
  const { data, isLoading, error, refetch } = useGetWishlistQuery();
  const [removeFromWishlist] = useRemoveFromWishlistMutation();
  const { wishlistItems } = useSelector((state) => state.wishlist);

  useEffect(() => {
    if (data?.wishlist) {
      dispatch(setWishlist(data.wishlist));
    }
  }, [data, dispatch]);

  const handleRemove = async (productId) => {
    try {
      await removeFromWishlist(productId).unwrap();
      dispatch(removeWishlistItem(productId));
      refetch();
    } catch (error) {
      console.error("Error removing from wishlist:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link to="/" className="flex items-center text-pink-500 hover:text-pink-600 mb-4">
              <FiArrowLeft className="mr-2" />
              Back to Shopping
            </Link>
            <h1 className="text-3xl font-bold text-white">My Wishlist</h1>
            <p className="text-gray-400 mt-2">
              {wishlistItems.length} item{wishlistItems.length !== 1 ? "s" : ""} saved
            </p>
          </div>
        </div>

        {error && (
          <div className="bg-red-900/20 border border-red-700 text-red-400 px-4 py-3 rounded mb-6">
            {error?.data?.message || "Error loading wishlist"}
          </div>
        )}

        {wishlistItems.length === 0 ? (
          <div className="bg-[#1A1A1A] rounded-lg shadow-md p-12 text-center">
            <FiShoppingCart className="mx-auto text-gray-500 mb-4" size={48} />
            <h2 className="text-2xl font-semibold text-white mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-gray-400 mb-6">
              Start adding items to your wishlist and save them for later!
            </p>
            <Link
              to="/shop"
              className="inline-block bg-gradient-to-r from-pink-500 to-orange-500 text-white px-6 py-2 rounded-lg hover:shadow-lg transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistItems.map((product) => (
              <div
                key={product._id}
                className="bg-[#1A1A1A] rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
              >
                {/* Product Image */}
                <Link to={`/product/${product._id}`}>
                  <div className="relative h-64 bg-gray-800 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-110 transition"
                    />
                  </div>
                </Link>

                {/* Product Info */}
                <div className="p-4">
                  <Link
                    to={`/product/${product._id}`}
                    className="hover:text-pink-500"
                  >
                    <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-2xl font-bold text-pink-500">
                        ${product.price}
                      </p>
                      {product.countInStock > 0 ? (
                        <p className="text-sm text-green-500">In Stock</p>
                      ) : (
                        <p className="text-sm text-red-500">Out of Stock</p>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      to={`/product/${product._id}`}
                      className="flex-1 bg-gradient-to-r from-pink-500 to-orange-500 text-white py-2 rounded-lg hover:shadow-lg transition text-center font-semibold"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleRemove(product._id)}
                      className="bg-red-900/30 text-red-400 p-2 rounded-lg hover:bg-red-900/50 transition"
                      title="Remove from wishlist"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
