import React from "react";
import { Carousel } from "react-bootstrap";

const bannerSlides = [
  {
    id: 1,
    image: "/images/banner1.jpg",
    title: "DISCOVER YOUR MOVIE",
    description: "Enjoy the latest movies and exciting cinema experiences",
  },
  {
    id: 2,
    image: "/images/banner2.jpg",
    title: "SPECIAL MOVIE TICKET",
    description: "Get special offers when booking your favorite movie tickets",
  },
  {
    id: 3,
    image: "/images/banner3.jpg",
    title: "BOOK YOUR TICKETS NOW",
    description: "Choose your favorite movie and book your tickets today",
  },
];

function Banner() {
  return (
    <Carousel controls={true} indicators={true} interval={3000}>
      {bannerSlides.map((slide) => (
        <Carousel.Item key={slide.id}>
          <img
            className="d-block w-100 banner-img"
            src={slide.image}
            alt={slide.title}
          />
          <Carousel.Caption className="banner-caption rounded px-3 py-2">
            <h3 className="fw-bold">{slide.title}</h3>
            <p className="mb-0">{slide.description}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default Banner;
