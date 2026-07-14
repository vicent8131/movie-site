import MovieCard from './MovieCard';
import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import './style.css';


function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  useEffect(() => {
    async function fetchMovies(){
      const{data, error} = await supabase.from('movies').select('*');
      if(error){
        console.log("Error: ", error);

      }else{
        setMovies(data);
      }
    }
    fetchMovies();
  }, []);


  return (
    <div>
      <input
        type="text"
        placeholder="Search for a movie..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <h1>MOVIES SITE</h1>
      {movies
        .filter(
          (movie) =>
            movie.isPublicDomain &&
            movie.title.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .map((movie) => (
          <MovieCard key={movie.title} movie={movie} />
        ))}
    </div>
  );
}
export default App;