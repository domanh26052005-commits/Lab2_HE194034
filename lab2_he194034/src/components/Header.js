import React from "react";
import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { FaFilm, FaTicketAlt } from "react-icons/fa";

function Header({ totalTickets, activeMenu, onSelectMenu }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onSelectMenu("Home");
          }}
          className="fw-bold d-flex align-items-center"
        >
          <FaFilm className="me-2 text-warning" />
          Manh Do CINEMA
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="cinema-navbar" />

        <Navbar.Collapse id="cinema-navbar">
          <Nav className="me-auto">
            <Nav.Link
              active={activeMenu === "Home"}
              onClick={() => onSelectMenu("Home")}
            >
              Home
            </Nav.Link>
            <Nav.Link
              active={activeMenu === "Movies"}
              onClick={() => onSelectMenu("Movies")}
            >
              Movies
            </Nav.Link>
            <Nav.Link
              active={activeMenu === "Now Showing"}
              onClick={() => onSelectMenu("Now Showing")}
            >
              Now Showing
            </Nav.Link>
            <Nav.Link
              active={activeMenu === "Coming Soon"}
              onClick={() => onSelectMenu("Coming Soon")}
            >
              Coming Soon
            </Nav.Link>
          </Nav>

          <Nav>
            <Nav.Link
              active={activeMenu === "My Tickets"}
              onClick={() => onSelectMenu("My Tickets")}
              className="d-flex align-items-center"
            >
              <FaTicketAlt className="me-2 text-warning" />
              My Tickets
              <Badge bg="danger" pill className="ms-2">
                {totalTickets}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
