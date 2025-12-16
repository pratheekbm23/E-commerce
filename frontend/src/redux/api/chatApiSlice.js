import { apiSlice } from "./apiSlice";

const CHAT_URL = "/api/chat";

export const chatApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    sendMessage: builder.mutation({
      query: (message) => ({
        url: `${CHAT_URL}/send`,
        method: "POST",
        body: { message },
      }),
      invalidatesTags: ["Chat"],
    }),
  }),
});

export const { useSendMessageMutation } = chatApiSlice;
