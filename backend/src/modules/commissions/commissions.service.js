const commissions = [
  {
    id: "commission_001",
    userId: "demo-user",
    orderId: "order_001",
    amount: 120000,
    currency: "VND",
    status: "pending"
  }
];

export async function listCommissions(userId) {
  return commissions.filter((commission) => commission.userId === userId);
}
