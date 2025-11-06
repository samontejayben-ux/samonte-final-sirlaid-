const express = require("express");
const router = express.Router();

//import model
const { Orderitem } = require("../models");

//routes
//add new Orderitem
router.post("/new", async (req, res) => {
  try {
    //add new orderitem
    const orderitem = req.body;
    await Orderitem.create(orderitem);
    res.status(200).send({
      message: "Succesfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during new orderitem",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofOrderitem = await Orderitem.findAll();
    res.status(200).json(listofOrderitem);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving   Orderitem data ",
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
    const updatedOrderitem = await Orderitem.update(
      {
        name: name,
        type: type,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Successfully updated",
      data: updatedOrderitem,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error acoured when updating orderitem record.",
      error,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.Orderitem;
    const delOrderitem = await Orderitem.destroy({
      where: { id: id },
    });
    res.status(200).send({
      message: "Deleted Successfully",
      orderitem: delOrderitem,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while deleting orderitem data.",
      error,
    });
  }
});

module.exports = router;
