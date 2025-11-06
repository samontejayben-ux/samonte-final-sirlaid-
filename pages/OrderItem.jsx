import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import OrderItemTable from "../components/OrderitemTable";
import OrderItemModal from "../components/OrderItemModal";
import axios from "axios";

const OrderItem = () => {
  const [show, setShow] = useState(false);
  const [ListofOrderItem, setListOfOrderItem] = useState([]);
  const [currentItem, setCurrentItem] = useState(null); // For edit

  const handleClose = () => {
    setShow(false);
    setCurrentItem(null);
  };
  const handleShow = (item = null) => {
    setCurrentItem(item);
    setShow(true);
  };

  // Fetch OrderItems from backend
  const fetchOrderItems = async () => {
    try {
      const response = await axios.get("http://localhost:3005/api/orderitem");
      setListOfOrderItem(response.data);
    } catch (error) {
      console.error("Error fetching order items:", error);
    }
  };

  useEffect(() => {
    fetchOrderItems();
  }, []);

  // Add or Update OrderItem
  const handleSave = async (item) => {
    try {
      if (item.id) {
        // Edit
        await axios.put(`http://localhost:3005/api/orderitem/${item.id}`, item);
      } else {
        // Add
        await axios.post("http://localhost:3005/api/orderitem/new", item);
      }
      fetchOrderItems();
      handleClose();
    } catch (error) {
      console.error("Error saving order item:", error);
    }
  };

  // Delete OrderItem
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3005/api/orderitem/${id}`);
      fetchOrderItems();
    } catch (error) {
      console.error("Error deleting order item:", error);
    }
  };

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Order Items</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>List of Order Items</h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              Add OrderItem
            </Button>
          </div>
        </Col>
      </Row>
      <OrderItemTable
        data={ListofOrderItem}
        handleDelete={handleDelete}
        handleUpdate={handleShow}
      />
      <OrderItemModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        orderItem={currentItem}
      />
    </div>
  );
};

export default OrderItem;
