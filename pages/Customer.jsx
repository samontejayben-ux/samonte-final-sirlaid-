import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import CustomerTable from "../components/CustomerTable";
import CustomerModal from "../components/CustomerModal";
import axios from "axios";

const Customer = () => {
  const [show, setShow] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null); // for edit

  const handleClose = () => {
    setShow(false);
    setSelectedCustomer(null); // reset when modal closes
  };
  const handleShow = () => setShow(true);

  // Fetch customers
  const fetchCustomers = async () => {
    try {
      const response = await axios.get("http://localhost:3005/api/customer");
      setCustomers(response.data);
    } catch (error) {
      console.error("Error fetching customers:", error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Add new customer
  const handleSave = async (customerData) => {
    try {
      if (selectedCustomer) {
        // Update
        await axios.put(
          `http://localhost:3005/api/customer/${selectedCustomer.id}`,
          customerData
        );
      } else {
        // Create new
        await axios.post(
          "http://localhost:3005/api/customer/new",
          customerData
        );
      }
      handleClose();
      fetchCustomers(); // refresh list
    } catch (error) {
      console.error("Error saving customer:", error);
    }
  };

  // Delete customer
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3005/api/customer/${id}`);
      fetchCustomers();
    } catch (error) {
      console.error("Error deleting customer:", error);
    }
  };

  // Edit customer
  const handleUpdate = (customer) => {
    setSelectedCustomer(customer);
    handleShow();
  };

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Customer</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-4">
        <h1>List of Customer</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={handleShow}>
              Add Customer
            </Button>
          </div>
        </Col>
      </Row>

      <CustomerTable
        data={customers}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />

      <CustomerModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        customer={selectedCustomer}
      />
    </div>
  );
};

export default Customer;
