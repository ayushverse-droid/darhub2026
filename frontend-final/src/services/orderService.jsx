// services/orderService.jsx

export const createOrder = async (payload) => {
  console.log("📦 MOCK ORDER PAYLOAD:", payload);

  // simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // fake success response
  return {
    success: true,
    order_id: Math.floor(Math.random() * 100000),
    message: "Order created successfully (mock)",
  };
};
