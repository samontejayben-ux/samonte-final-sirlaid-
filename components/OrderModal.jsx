import React, { useEffect, useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const OrderModal = ({ show, handleClose, handleSave, order }) => {
  const [formData, setFormData] = useState({
    total_amount: "",
    status: "",
  });

  // Populate form when editing
  useEffect(() => {
    if (order) {
      setFormData({
        total_amount: order.total_amount,
        status: order.status,
      });
    } else {
      setFormData({
        total_amount: "",
        status: "",
      });
    }
  }, [order]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    handleSave(formData);
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>{order ? "Edit Order" : "Add Order"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          {/* Total Amount */}
          <Form.Group className="mb-3">
            <Form.Label>Total Amount</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              name="total_amount"
              value={formData.total_amount}
              onChange={handleChange}
              placeholder="Enter total amount"
            />
          </Form.Group>

          {/* Status */}
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="">-- Select Status --</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>
      c
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {order ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default OrderModal;
