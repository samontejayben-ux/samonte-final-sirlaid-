const express = require("express");
const app = express();
const port = 3005;

const db = require("./models");
const customerRouter = require("./routes/customer");
const orderRouter = require("./routes/order");
const orderitemRouter = require("./routes/orderitem");
const productRouter = require("./routes/product");
const vendorRouter = require("./routes/vendor");
const cors = require("cors");

app.use(express.json());
app.use(cors());

app.use("/api/customer", customerRouter);
app.use("/api/order", orderRouter);
app.use("/api/orderitem", orderitemRouter);
app.use("/api/product", productRouter);
app.use("/api/vendor", vendorRouter);

db.sequelize.sync().then(() => {
  app.listen(port, () =>
    console.log(`Server Running at http://localhost:${port}`)
  );
});
