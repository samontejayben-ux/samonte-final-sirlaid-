import React from "react";
import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";

const OrderTable = ({ data, handleDelete, handleUpdate }) => {
  return (
    <div>
      <Table responsive="sm">
        <thead>
          <tr>
            <th>#</th>
            <th>total_amount</th>
            <th>status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((Order, key) => {
            return (
              <tr key={key}>
                <td>{key + 1}</td>
                <td>{Order.total_amount}</td>
                <td>{Order.status}</td>

                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    title="Edit"
                    onClick={() => handleUpdate(Order)}
                  >
                    <MdEdit />
                  </Button>{" "}
                  <Button
                    variant="danger"
                    title="Delete"
                    size="sm"
                    onClick={() => handleDelete(Order)}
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

export default OrderTable;
