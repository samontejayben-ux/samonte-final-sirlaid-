import React from "react";
import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";

const OrderitemTable = ({ data, handleDelete, handleUpdate }) => {
  return (
    <div>
      <Table responsive="sm">
        <thead>
          <tr>
            <th>#</th>
            <th>quantity</th>
            <th>unit_price</th>
          </tr>
        </thead>
        <tbody>
          <th>#</th>
          <th>1</th>
          <th>180.00</th>
          {data.map((Orderitem, key) => {
            return (
              <tr key={key}>
                <td>{key + 1}</td>
                <td>{Orderitem.quantity}</td>
                <td>{Orderitem.unitprice}</td>

                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    title="Edit"
                    onClick={() => handleUpdate(Orderitem)}
                  >
                    <MdEdit />
                  </Button>{" "}
                  <Button
                    variant="danger"
                    title="Delete"
                    size="sm"
                    onClick={() => handleDelete(Orderitem.id)}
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

export default OrderitemTable;
