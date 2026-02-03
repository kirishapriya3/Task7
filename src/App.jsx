// import './App.css'
import {useState} from "react";
import {BrowserRouter, Routes,Route} from "react-router-dom";
import Home from "./pages/Home"
import MovieDetails from "./pages/MovieDetails"

export default function App() {
  const[query,setQuery] = useState("");
  const[movies,setMovies] = useState([]);
  const[page,setPage] = useState(1);
  const[type,setType] = useState("");

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home query={query} setQuery={setQuery} movies={movies} setMovies={setMovies} page={page} setPage={setPage} type={type} setType={setType}/>} />
      <Route path="/movie/:id" element={< MovieDetails/>} />
      </Routes>
      </BrowserRouter>
      
   
  );
}

