const express = require("express");
const router = express.Router();

//import model
const { Vendor } = require("../models");

//routes
//add new vendor
router.post("/new", async (req, res) => {
  try {
    //add new vendor
    const vendor = req.body;
    await Vendor.create(vendor);
    res.status(200).send({
      message: "Succesfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during new vendor",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listOfVendor = await Vendor.findAll();
    res.status(200).json(listOfVendor);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving   vendor data",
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
    const updatedVendor = await Vendor.update(
      {
        name: name,
        type: type,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Successfully updated",
      data: updatedVendor,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error acoured when updating Vendor record.",
      error,
    });
  }
});

module.exports = router;
