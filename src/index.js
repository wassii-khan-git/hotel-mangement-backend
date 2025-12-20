import express, { urlencoded } from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";
//import Routes
import restaurantRouter from "./routes/restaurant.routes.js";
import orderRouter from "./routes/order.routes.js";
import cartRouter from "./routes/cart.routes.js";
import { connectDb } from "./db/connection.js";

dotenv.config();

// app
const app = express();

// database connection
await connectDb();

// middlewares
app.use(express.static("public"));
app.use(express.json({ limit: "50mb" }));
app.use(urlencoded({ limit: "50mb", extended: true }));

// cors
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://hotel-mangement-backend.vercel.app/v1/api",
    ],
    credentials: true,
  })
);

app.use(cookieParser());

app.use("/v1/api", restaurantRouter);
app.use("/v1/api", orderRouter);
app.use("/v1/api", cartRouter);

// test route
app.get("/", (req, res) => {
  res
    .status(200)
    .json({ status: 200, success: true, message: "Hello from Crazy" });
});

// server listening
app.listen(process.env.PORT, () => {
  console.log(`server is listening on port: ${process.env.PORT}`);
});

export default app;
