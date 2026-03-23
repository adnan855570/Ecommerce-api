import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import errorMiddleware from "./src/middleware/error.middleware.js";

import authRoutes from "./src/modules/auth/auth.routes.js";
import usersRoutes from "./src/modules/users/users.routes.js";
import categoriesRoutes from "./src/modules/categories/categories.routes.js";
import productsRoutes from "./src/modules/products/products.routes.js";
import cartRoutes from "./src/modules/cart/cart.routes.js";
import ordersRoutes from "./src/modules/orders/orders.routes.js";
import paymentsRoutes from "./src/modules/payments/payments.routes.js";
import reviewsRoutes from "./src/modules/reviews/reviews.routes.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.status(200).json({ success: true, message: "Server is running." });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api/reviews", reviewsRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

app.use(errorMiddleware);

export default app;
