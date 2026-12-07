import React from "react";
import { Container, Table, Alert, Badge } from "react-bootstrap";

function MyTickets({ purchasedTickets, totalTickets }) {
  const totalAmount = purchasedTickets.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Container className="py-4" id="my-tickets">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h2 className="mb-0 fw-bold">My Tickets</h2>
        <Badge bg="primary" className="fs-6">
          Total Tickets: {totalTickets}
        </Badge>
      </div>

      {purchasedTickets.length === 0 ? (
        <Alert variant="info">
          You have not purchased any tickets yet.
        </Alert>
      ) : (
        <>
          <Table striped bordered hover responsive>
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Movie Name</th>
                <th>Genre</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {purchasedTickets.map((ticket, index) => (
                <tr key={ticket.id}>
                  <td>{index + 1}</td>
                  <td>{ticket.name}</td>
                  <td>{ticket.genre}</td>
                  <td>{ticket.price.toLocaleString()} VND</td>
                  <td>{ticket.quantity}</td>
                  <td>{(ticket.price * ticket.quantity).toLocaleString()} VND</td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="text-end fw-bold fs-5">
            Total Payment: {totalAmount.toLocaleString()} VND
          </div>
        </>
      )}
    </Container>
  );
}

export default MyTickets;
