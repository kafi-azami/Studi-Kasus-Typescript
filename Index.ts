interface Order {
  id: number;
  customer: string;
  menu: string;
  qty: number;
  price: number;
}

const orders: Order[] = [
  { id: 1, customer: "Andi", menu: "Nasi Goreng", qty: 2, price: 20000 },
  { id: 2, customer: "Budi", menu: "Mie Ayam", qty: 1, price: 15000 },
  { id: 3, customer: "Citra", menu: "Es Teh", qty: 3, price: 5000 },
  { id: 4, customer: "Andi", menu: "Es Jeruk", qty: 1, price: 8000 },
];

// 1. Hitung total harga (qty * price)
const ordersWithTotal = orders.map(order => ({
  ...order,
  total: order.qty * order.price
}));
console.log("1. Orders with total:", ordersWithTotal);

// 2. Buat array baru dengan customer + total
const customerTotals: { customer: string; total: number }[] = [];
for (const order of ordersWithTotal) {
  customerTotals.push({
    customer: order.customer,
    total: order.total
  });
}
console.log("2. Customer Totals :", customerTotals);

// 3. Daftar pesanan dengan qty > 1
const filteredOrders = ordersWithTotal.filter(order => order.qty > 1);
console.log("3. Orders dengan qty > 1:", filteredOrders);
