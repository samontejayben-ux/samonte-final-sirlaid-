import React from "react";
import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { MdEdit, MdDelete } from "react-icons/md";

const CustomerTable = ({ data, handleDelete, handleUpdate }) => {
  return (
    <div>
      <Table responsive="sm">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {data.map((customer, key) => {
            return (
              <tr key={key}>
                <td>{key + 1}</td>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    title="Edit"
                    onClick={() => handleUpdate(customer)}
                  >
                    <MdEdit />
                  </Button>{" "}
                  <Button
                    variant="danger"
                    title="Delete"
                    size="sm"
                    onClick={() => handleDelete(customer.id)}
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

export default CustomerTable;
