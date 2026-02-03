import React from 'react'
import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {getMovieDetails} from "../api/omdb";
export default function MovieDetails() {
  const {id} = useParams();
  const[movie,setMovie]=useState(null);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  },[id]);

  if(!movie) return <p>Loading...</p>;

  return (
    <div className=' overflow-hidden  cursor-pointer transform-gpu transition duration-300  hover:scale-105 flex justify-center mt-20 p-10 font-family: Arial '>
      <img src={movie.Poster} alt="" className='w-64 mb-4'/>
      <div className='flex flex-col justify-center p-10' >     
         <h1 className='text-3xl font-bold'>{movie.Title}</h1>
      <p className='mt-4'>{movie.Year} • {movie.Genre}</p>
      <p className='mt-2'>{movie.Genre}</p>
      <p className='mt-2'>⭐ {movie.imdbRating}</p>
      <p className='mt-2'>Cast: {movie.Actors}</p>
      </div>
    </div>
  );
}

