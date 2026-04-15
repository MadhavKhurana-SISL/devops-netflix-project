import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "YOUR_TMDB_API_KEY_HERE";

function MovieModal({ movie, onClose }) {
  const [trailer, setTrailer] = useState("");

  useEffect(() => {
    async function fetchTrailer() {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}`
      );

      const video = res.data.results.find(v => v.type === "Trailer");

      if (video) {
        setTrailer(video.key);
      }
    }

    fetchTrailer();
  }, [movie]);

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        <h2>{movie.title}</h2>

        {trailer ? (
          <iframe
            width="100%"
            height="300"
            src={`https://www.youtube.com/embed/${trailer}`}
            title="trailer"
            allowFullScreen
          ></iframe>
        ) : (
          <p>No trailer available</p>
        )}

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default MovieModal;