import { apiSlice } from "./apiSlice";

const COUPON_URL = "/api/coupons";

export const couponApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    validateCoupon: builder.mutation({
      query: (code) => ({
        url: `${COUPON_URL}/validate`,
        method: "POST",
        body: { code },
      }),
    }),

    createCoupon: builder.mutation({
      query: (data) => ({
        url: `${COUPON_URL}/`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Coupon"],
    }),

    getAllCoupons: builder.query({
      query: () => `${COUPON_URL}/`,
      providesTags: ["Coupon"],
    }),

    getCouponById: builder.query({
      query: (id) => `${COUPON_URL}/${id}`,
      providesTags: ["Coupon"],
    }),

    updateCoupon: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `${COUPON_URL}/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Coupon"],
    }),

    deleteCoupon: builder.mutation({
      query: (id) => ({
        url: `${COUPON_URL}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Coupon"],
    }),
  }),
});

export const {
  useValidateCouponMutation,
  useCreateCouponMutation,
  useGetAllCouponsQuery,
  useGetCouponByIdQuery,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
} = couponApiSlice;
