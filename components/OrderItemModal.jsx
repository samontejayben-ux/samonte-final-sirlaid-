import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const OrderItemModal = ({ show, handleClose, handleSave, orderItem }) => {
  const [formData, setFormData] = useState({ quantity: "", unit_price: "" });

  useEffect(() => {
    if (orderItem) {
      setFormData({
        quantity: orderItem.quantity,
        unit_price: orderItem.unit_price,
      });
    } else {
      setFormData({ quantity: "", unit_price: "" });
    }
  }, [orderItem]);

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSave = () => {
    handleSave({ ...formData, id: orderItem?.id });
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>{orderItem ? "Edit" : "Add"} Order Item</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Quantity</Form.Label>
            <Form.Control
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={onChange}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Unit Price</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              name="unit_price"
              value={formData.unit_price}
              onChange={onChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={onSave}>
          Save
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default OrderItemModal;
