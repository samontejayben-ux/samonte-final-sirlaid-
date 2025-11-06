import React, { useEffect, useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const VendorModal = ({ show, handleClose, handleSave, vendor }) => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
  });

  // Populate form when editing
  useEffect(() => {
    if (vendor) {
      setFormData({
        name: vendor.name,
        contact: vendor.contact,
      });
    } else {
      setFormData({ name: "", contact: "" });
    }
  }, [vendor]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    handleSave(formData);
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>{vendor ? "Edit Vendor" : "Add Vendor"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          {/* Vendor Name */}
          <Form.Group className="mb-3">
            <Form.Label>Vendor Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter vendor name"
            />
          </Form.Group>

          {/* Vendor Contact */}
          <Form.Group className="mb-3">
            <Form.Label>Contact</Form.Label>
            <Form.Control
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Enter contact info"
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {vendor ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default VendorModal;
