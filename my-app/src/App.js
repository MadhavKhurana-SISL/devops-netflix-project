import React, { useState } from "react";
import "./App.css";
import MovieRow from "./MovieRow";
import MovieModal from "./MovieModal";
import requests from "./api";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div className="app">

      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">NETFLIX</div>
      </div>

      {/* HERO */}
      <header className="hero">
        <h1>Unlimited Movies & Shows</h1>
        <p>Watch trailers instantly</p>
      </header>

      {/* MOVIE ROWS */}
      <MovieRow
        title="Trending Now"
        fetchUrl={requests.trending}
        setSelectedMovie={setSelectedMovie}
      />

      <MovieRow
        title="Top Rated"
        fetchUrl={requests.topRated}
        setSelectedMovie={setSelectedMovie}
      />

      {/* TRAILER MODAL */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

    </div>
  );
}

export default App;