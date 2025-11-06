const express = require("express");
const router = express.Router();

//import model
const { Customer } = require("../models");

//routes
//add new customer
router.post("/new", async (req, res) => {
  try {
    //add new customer
    const customer = req.body;
    await Customer.create(customer);
    res.status(200).send({
      message: "Succesfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during new customer",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listOfCustomer = await Customer.findAll();
    res.status(200).json(listOfCustomer);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving customer data",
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
    const updatedCustomer = await Customer.update(
      {
        name: name,
        type: type,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Successfully updated",
      data: updatedCustomer,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error acoured when updating customer record.",
      error,
    });
  }
});

module.exports = router;
