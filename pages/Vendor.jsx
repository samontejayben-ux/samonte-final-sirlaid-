import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import VendorTable from "../components/VendorTable";
import VendorModal from "../components/VendorModal";
import axios from "axios";

const Vendor = () => {
  const [show, setShow] = useState(false);
  // state for the Vendor
  const [ListofVendor, setListOfUser] = useState([]);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // API Call to the back en (Get) request
  useEffect(() => {
    axios.get("http://localhost:3005/api/vendor").then((reponse) => {
      console.log(reponse.data);
      setListOfUser(reponse);
    });
  });
  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Vendor</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>List of Vendor </h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              Add Vendor
            </Button>
          </div>
        </Col>
      </Row>
      <VendorTable data={ListofVendor} />
      <VendorModal show={show} handleClose={handleClose} />
    </div>
  );
};

export default Vendor;
