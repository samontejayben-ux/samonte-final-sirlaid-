const express = require("express");
const router = express.Router();

//import model
const { Order } = require("../models");

//routes
//add new order
router.post("/new", async (req, res) => {
  try {
    //add new order
    const order = req.body;
    await Order.create(order);
    res.status(200).send({
      message: "Succesfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during new order",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listOfOrder = await Order.findAll();
    res.status(200).json(listOfOrder);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving   order data",
      error,
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { name, type } = req.body;
    //update to the db
    const updatedOrder = await Order.update(
      {
        name: name,
        type: type,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Successfully updated",
      data: updatedOrder,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error acoured when updating order record.",
      error,
    });
  }
});

module.exports = router;
