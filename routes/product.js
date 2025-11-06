const express = require("express");
const router = express.Router();

//import model
const { Product } = require("../models");

//routes
//add new product
router.post("/new", async (req, res) => {
  try {
    //add new product
    const product = req.body;
    await Product.create(product);
    res.status(200).send({
      message: "Succesfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during new product",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listOfProduct = await Product.findAll();
    res.status(200).json(listOfProduct);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving  product data",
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
    const updatedProduct = await Product.update(
      {
        name: name,
        type: type,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Successfully updated",
      data: updatedProduct,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error acoured when updating Product record.",
      error,
    });
  }
});

module.exports = router;
