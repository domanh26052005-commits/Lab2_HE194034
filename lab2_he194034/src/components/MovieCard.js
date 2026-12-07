import React from "react";
import { Card, Button, Badge } from "react-bootstrap";

function MovieCard({ movie, onBuyTicket }) {
  const isSoldOut = movie.availableTickets <= 0;

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={movie.image}
        alt={movie.name}
        style={{ height: "220px", objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="mb-0">{movie.name}</Card.Title>
          <Badge bg={isSoldOut ? "secondary" : "success"}>
            {movie.status}
          </Badge>
        </div>

        <Card.Text className="mb-1">
          <strong>Genre:</strong> {movie.genre}
        </Card.Text>
        <Card.Text className="mb-1">
          <strong>Price:</strong> {movie.price.toLocaleString()} VND
        </Card.Text>
        <Card.Text className="mb-1">
          <strong>Sold Tickets:</strong> {movie.soldTickets}
        </Card.Text>
        <Card.Text className="mb-3">
          <strong>Available Tickets:</strong>{" "}
          <span className={isSoldOut ? "text-danger fw-bold" : "fw-bold"}>
            {movie.availableTickets}
          </span>
        </Card.Text>

        <Button
          variant={isSoldOut ? "secondary" : "primary"}
          disabled={isSoldOut}
          onClick={() => onBuyTicket(movie)}
          className="mt-auto w-100"
        >
          {isSoldOut ? "Sold Out" : "Buy Ticket"}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
