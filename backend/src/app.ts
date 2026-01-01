import express from "express";
import cors from "cors";
import adminRoutes from "./routes/admin.routes";
import orderRoutes from "./routes/order.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/admin", adminRoutes);
app.use("/orders", orderRoutes);

export default app;
