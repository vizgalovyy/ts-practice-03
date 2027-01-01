/*
 * В інтернет-магазині в кожного замовлення є статус. Опиши статуси типом
 * і виведи замовлення в консоль.
 * 1. Опиши тип OrderStatus — union рядків "pending", "shipped", "delivered"
 *    і "cancelled".
 * 2. Опиши тип Order з полями id і product (рядки) і status (OrderStatus).
 *    Вкажи тип Order[] для масиву orders.
 * 3. Перебери orders методом forEach і виведи в консоль для кожного
 *    замовлення: скасованого ("cancelled") — "PRODUCT: refund",
 *    решти — "PRODUCT: STATUS".
 */
type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";

type Orders = {
  id: string;
  product: string;
  status: OrderStatus;
};
const orders: Orders[] = [
  { id: "o1", product: "Desk lamp", status: "pending" },
  { id: "o2", product: "Wireless mouse", status: "shipped" },
  { id: "o3", product: "Coffee grinder", status: "delivered" },
  { id: "o4", product: "Yoga mat", status: "cancelled" },
];

orders.forEach(({ status, product }) => {
  if (status === "cancelled") {
    console.log(`${product}: refund`);
  } else {
    console.log(`${product}: ${status}`);
  }
});
