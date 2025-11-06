import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import ProductTable from "../components/ProductTable";
import ProductModal from "../components/ProductModal";
import axios from "axios";

const Product = () => {
  const [show, setShow] = useState(false);
  // state for the Product
  const [ListofProduct, setListOfUser] = useState([]);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // API Call to the back en (Get) request
  useEffect(() => {
    axios.get("http://localhost:3005/api/product").then((reponse) => {
      console.log(reponse.data);
      setListOfUser(reponse);
    });
  });
  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Product</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>List of Product </h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              Add Product
            </Button>
          </div>
        </Col>
      </Row>
      <ProductTable data={ListofProduct} />
      <ProductModal show={show} handleClose={handleClose} />
    </div>
  );
};

export default Product;
