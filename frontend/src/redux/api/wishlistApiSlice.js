import { apiSlice } from "./apiSlice";

const WISHLIST_URL = "/api/wishlist";

export const wishlistApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    addToWishlist: builder.mutation({
      query: (productId) => ({
        url: `${WISHLIST_URL}/add`,
        method: "POST",
        body: { productId },
      }),
      invalidatesTags: ["Wishlist"],
    }),

    removeFromWishlist: builder.mutation({
      query: (productId) => ({
        url: `${WISHLIST_URL}/remove`,
        method: "POST",
        body: { productId },
      }),
      invalidatesTags: ["Wishlist"],
    }),

    toggleWishlist: builder.mutation({
      query: (productId) => ({
        url: `${WISHLIST_URL}/toggle`,
        method: "POST",
        body: { productId },
      }),
      invalidatesTags: ["Wishlist"],
    }),

    getWishlist: builder.query({
      query: () => `${WISHLIST_URL}/`,
      providesTags: ["Wishlist"],
    }),
  }),
});

export const {
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useToggleWishlistMutation,
  useGetWishlistQuery,
} = wishlistApiSlice;
