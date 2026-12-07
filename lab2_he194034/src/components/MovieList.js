import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import MovieCard from "./MovieCard";

function MovieList({ movies, onBuyTicket }) {
  return (
    <Container className="py-4">
      <h2 className="mb-4 fw-bold">Movie List</h2>

      {movies.length === 0 ? (
        <p className="text-muted">No movies available.</p>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-4">
          {movies.map((movie) => (
            <Col key={movie.id}>
              <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default MovieList;
