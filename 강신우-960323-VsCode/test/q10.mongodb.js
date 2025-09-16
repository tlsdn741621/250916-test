db.orders.insertMany([
  {
    _id: "order1",
    userId: "user1",
    productId: "prod1",
    quantity: 2,
    amount: 2400,
    status: "completed",
    orderDate: ISODate("2024-02-01T12:00:00Z"),
    city: "Seoul",
  },
  {
    _id: "order2",
    userId: "user2",
    productId: "prod2",
    quantity: 1,
    amount: 800,
    status: "completed",
    orderDate: ISODate("2024-01-15T16:00:00Z"),
    city: "Busan",
  },
  {
    _id: "order3",
    userId: "user3",
    productId: "prod3",
    quantity: 3,
    amount: 1800,
    status: "pending",
    orderDate: ISODate("2024-02-10T09:30:00Z"),
    city: "Incheon",
  },
]);

db.orders.aggregate([
  {
    $match: {
      orderDate: {
        $gte: ISODate("2024-01-01T00:00:00Z"),
        $lt: ISODate("2024-03-01T00:00:00Z"),
      },
    },
  },
  {
    $group: {
      _id: "$productId",
      totalSales: {
        $sum: "$quantity",
      },
    },
  },
  { $sort: { totalSales: -1 } },
  { $limit: 2 },
]);
