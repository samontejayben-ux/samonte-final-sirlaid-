import React from "react";
import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";

const VendorTable = ({ data, handleDelete, handleUpdate }) => {
  return (
    <div>
      <Table responsive="sm">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Contact</th>
          </tr>
        </thead>
        <tbody>
          {data.map((Vendor, key) => {
            return (
              <tr key={key}>
                <td>{key + 1}</td>
                <td>{Vendor.contact}</td>
                <td>{Vendor.name}</td>

                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    title="Edit"
                    onClick={() => handleUpdate(Vendor)}
                  >
                    <MdEdit />
                  </Button>{" "}
                  <Button
                    variant="danger"
                    title="Delete"
                    size="sm"
                    onClick={() => handleDelete(Vendor.id)}
                  >
                    <MdDelete />
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
};

export default VendorTable;
