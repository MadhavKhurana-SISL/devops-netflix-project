const API_KEY = "562c7d57a76e678102ece404c191394a";

const requests = {
  trending: `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`,
  topRated: `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`,
};

export default requests;