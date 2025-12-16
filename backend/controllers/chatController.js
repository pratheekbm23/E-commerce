import asyncHandler from "../middlewares/asyncHandler.js";

const sendMessage = asyncHandler(async (req, res) => {
  const { message } = req.body;

  if (!message || message.trim() === "") {
    return res.status(400).json({ message: "Message cannot be empty" });
  }

  // Mock responses for now - replace with Gemini API later
  const mockResponses = {
    "product": "We have a wide variety of products available! You can browse our shop or search for specific items.",
    "price": "Our prices are competitive and we offer regular discounts. Check our promotions!",
    "shipping": "We offer fast and reliable shipping to most locations. You can track your order anytime.",
    "return": "We have a flexible 30-day return policy. Contact support for details.",
    "coupon": "Look for coupon codes in our promotions to get discounts on your purchase!",
    "order": "You can track your orders from your profile. Contact support if you have any issues.",
    "account": "You can manage your profile, orders, and preferences from your account page.",
    "payment": "We accept all major credit cards and digital payment methods.",
    "help": "How can I help you today? Ask about products, shipping, returns, or anything else!",
    "hi": "Hello! Welcome to our e-commerce store. How can I assist you?",
    "hello": "Hi there! What can I help you with today?",
  };

  let response = "Thanks for your message! Our support team is here to help. What specific question do you have?";
  
  // Find matching response
  for (const [keyword, reply] of Object.entries(mockResponses)) {
    if (message.toLowerCase().includes(keyword)) {
      response = reply;
      break;
    }
  }

  res.status(200).json({
    message: response,
    userMessage: message,
  });
});

export { sendMessage };
