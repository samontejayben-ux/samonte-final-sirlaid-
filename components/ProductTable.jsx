import React from "react";
import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";

const ProductTable = ({ data, handleDelete, handleUpdate }) => {
  return (
    <div>
      <Table responsive="sm">
        <thead>
          <tr>
            <th>#</th>
            <th>name</th>
            <th>product</th>
          </tr>
        </thead>
        <tbody>
          {data.map((Product, key) => {
            return (
              <tr key={key}>
                <td>{key + 1}</td>
                <td>{Product.price}</td>
                <td>{Product.name}</td>

                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    title="Edit"
                    onClick={() => handleUpdate(Product)}
                  >
                    <MdEdit />
                  </Button>{" "}
                  <Button
                    variant="danger"
                    title="Delete"
                    size="sm"
                    onClick={() => handleDelete(Product)}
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

export default ProductTable;
