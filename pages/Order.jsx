import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import OrderTable from "../components/OrderTable";
import OrderModal from "../components/OrderModal";
import axios from "axios";

export const Order = () => {
  const [show, setShow] = useState(false);
  // state for the Order
  const [ListofOrder, setListOfUser] = useState([]);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // API Call to the back en (Get) request
  useEffect(() => {
    axios.get("http://localhost:3005/api/order").then((reponse) => {
      console.log(reponse.data);
      setListOfUser(reponse);
    });
  });

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Order</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>List of Order</h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              Add Order
            </Button>
          </div>
        </Col>
      </Row>
      <OrderTable data={ListofOrder} />
      <OrderModal show={show} handleClose={handleClose} />
    </div>
  );
};

export default Order;
