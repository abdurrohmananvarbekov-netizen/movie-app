import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from "./components/MovieCard";
import "./index.css";

const API_KEY = 'dcea1fd7b3e65d34387ad6de7ef9cc5e';

function App() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [category, setCategory] = useState('popular');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  // Kinolarni yuklash
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        // MUHIM: URL-da https bo'lishi shart
        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/${category}?api_key=${API_KEY}&page=${page}`
        );
        setMovies(res.data.results);
        setFilteredMovies(res.data.results);
      } catch (error) {
        console.error("Xatolik yuz berdi:", error);
      }
    };
    fetchMovies();
  }, [category, page]);

  // Qidiruv funksiyasi
  const handleSearch = () => {
    // Agar search bo'sh bo'lsa, barcha kinolarni qaytaramiz
    if (search.trim() === "") {
      setFilteredMovies(movies);
      return;
    }
    const filtered = movies.filter(movie =>
      movie.title.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredMovies(filtered);
  };

  return (
    <div className="App">
      <div className="header-inner">
        <div className="container rel">
          <div className="row2">
            <button onClick={() => {setCategory('top_rated'); setPage(1)}} className="btns">Top kinolar</button>
            <button onClick={() => {setCategory('popular'); setPage(1)}} className="btns">Popular</button>
            <button onClick={() => {setCategory('upcoming'); setPage(1)}} className="btns">Upcoming</button>
          </div>
          
          <div className="fl">
            <div className="row1">
              <input 
                type="text" 
                placeholder="search" 
                value={search} 
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="btn" onClick={handleSearch}>Search</button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="append">
          {/* filteredMovies bo'sh bo'lishi ehtimolini tekshirish */}
          {filteredMovies && filteredMovies.length > 0 ? (
            filteredMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))
          ) : (
            <p style={{color: "white"}}>Kino topilmadi yoki yuklanmoqda...</p>
          )}
        </div>

        <div className="pn">
          <button className="prev" onClick={() => setPage(prev => Math.max(prev - 1, 1))}>prev</button>
          <span className="title">{page}</span>
          <button className="next" onClick={() => setPage(prev => prev + 1)}>next</button>
        </div>
      </div>
    </div>
  );
}

export default App;