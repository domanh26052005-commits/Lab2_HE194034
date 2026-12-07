import React, { useState } from "react";
import "./App.css";
import moviesData from "./data/movies";
import Header from "./components/Header";
import Banner from "./components/Banner";
import MovieList from "./components/MovieList";
import MyTickets from "./components/MyTickets";

function App() {
  const [activeMenu, setActiveMenu] = useState("Home");
  const [movies, setMovies] = useState(moviesData);
  const [purchasedTickets, setPurchasedTickets] = useState([]);

  // Tinh tong so ve da mua (ban dau la 0)
  const totalTickets = purchasedTickets.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Khi bam Buy Ticket: giam availableTickets, tang soldTickets, va them vao danh sach ve da mua
  const handleBuyTicket = (movie) => {
    if (movie.availableTickets <= 0) return;

    setMovies((prevMovies) =>
      prevMovies.map((item) =>
        item.id === movie.id
          ? {
              ...item,
              availableTickets: item.availableTickets - 1,
              soldTickets: item.soldTickets + 1,
            }
          : item
      )
    );

    setPurchasedTickets((prevTickets) => {
      const existing = prevTickets.find((item) => item.id === movie.id);
      if (existing) {
        return prevTickets.map((item) =>
          item.id === movie.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevTickets, { ...movie, quantity: 1 }];
    });
  };

  // Loc danh sach phim theo menu dang chon
  const filteredMovies = movies.filter((movie) => {
    if (activeMenu === "Now Showing") {
      return movie.status === "Now Showing";
    }
    if (activeMenu === "Coming Soon") {
      return movie.status === "Coming Soon";
    }
    return true;
  });

  return (
    <div>
      <Header
        totalTickets={totalTickets}
        activeMenu={activeMenu}
        onSelectMenu={setActiveMenu}
      />

      {activeMenu !== "My Tickets" && <Banner />}

      {activeMenu !== "My Tickets" && (
        <MovieList movies={filteredMovies} onBuyTicket={handleBuyTicket} />
      )}

      {(activeMenu === "Home" || activeMenu === "My Tickets") && (
        <MyTickets
          purchasedTickets={purchasedTickets}
          totalTickets={totalTickets}
        />
      )}
    </div>
  );
}

export default App;
