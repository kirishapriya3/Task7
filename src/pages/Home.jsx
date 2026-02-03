import {useState,useEffect} from 'react';
import {searchMovies} from "../api/omdb";
import {useNavigate} from "react-router-dom";
export default function Home({
    query,setQuery,movies,setMovies,page,setPage,type,setType
}) 
{
    const[error,setError] = useState("");

     useEffect(() => {
    if (query) {
      handleSearch(new Event("submit"));
    }
  }, [page]); 

    const navigate = useNavigate();

    const handleSearch = async(e) => {
        e.preventDefault();
        if(!query) return;

        const data = await searchMovies(query,page,type);

        if(data.Response === "False"){
            setError(data.Error);
            setMovies([]);
        } else{
            setMovies(data.Search);
            setError("");
        }
    };
  return (
    <div className='  max-w-6xl mx-auto font-family: Arial  '>
        <h1 className='mt-10 mb-10 flex justify-center text-3xl font-bold mb-4 '>Movie Search App 🎬</h1>
        <form onSubmit={handleSearch} className=' flex justify-center  gap-2 mb-10 text-black'>
        <input
        className='border p-2' 
        placeholder='Search Movies'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        />
        <select 
        className='border 1px solid black p-2'
        onChange={(e) =>setType(e.target.value)}
        >
            <option value="">All</option>
            <option value="movie">Movie</option>
            <option value="series">Series</option>
            <option value="episode">Episode</option>
        </select>
        <button className='bg-black text-white px-4'>Search</button>
        </form>
        {error && <p className='text-white-500 '>{error}</p>}
        <div className='grid grid-cols-4  gap-10 '>
            {movies.map((m) => (
                <div
                key={m.imdbID}
                className='cursor-pointer transform-gpu transition duration-300  hover:scale-105'
                onClick={() => navigate(`/movie/${m.imdbID}`)}
                >
                    <img src={m.Poster !== "N/A" ? m.Poster : "/no-image.jpg"} onError={(e) => { e.currentTarget.src="/no-image.jpg";}} alt={m.Title} className="w-full h-[300px] object-cover rounded"/>
                    <h3 className='font-semibold mt-8'>{m.Title}</h3>
                    <p className='mt-2'>{m.Year}</p>
                </div>
            ))}
        </div>
        {movies.length > 0 && (
            <div className='flex gap-4 mt-6 mb-6 '>
                <button onClick={() => setPage(page - 1)} disabled={page === 1} className='border black p-2 shadow'>Prev</button>
                <button onClick={() => setPage(page + 1)} className='border black p-2 shadow'>Next</button>
            </div>
        )}
    </div>
  );
}

