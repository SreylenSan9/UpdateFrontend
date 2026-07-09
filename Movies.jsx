// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import MovieCard from "../components/MovieCard";
// import { getMovies } from "../services/movieService";

// function Movies() {
//     const [movies, setMovies] = useState([]);
//     const [search, setSearch] = useState("");

//     useEffect(() => {
//         loadMovies();
//     }, []);

//     async function loadMovies() {
//         const response = await getMovies();
//         setMovies(response.data || response);
//     }

//     const filteredMovies = movies.filter(movie =>
//         movie.title.toLowerCase().includes(search.toLowerCase())
//     );

//     return (
//         <>
//             <Navbar />

//             <div className="max-w-7xl mx-auto p-6">
//                 <h1 className="text-3xl font-bold mb-6">Movies</h1>

//                 <input
//                     placeholder="Search movie..."
//                     value={search}
//                     onChange={e => setSearch(e.target.value)}
//                     className="border p-3 rounded-lg w-full mb-10"
//                 />

//                 <div className="grid md:grid-cols-3 gap-8">
//                     {filteredMovies.map(movie => (
//                         <MovieCard
//                             key={movie.id}
//                             movie={movie}
//                         />
//                     ))}
//                 </div>
//             </div>
//         </>
//     );
// }

// export default Movies;


import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { getMovies } from "../services/movieService";

import Footer from "../components/Footer";

function Movies() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMovies();
    }, []);

    async function loadMovies() {
        try {
            const response = await getMovies();
            setMovies(response.data || response);
        } catch (error) {
            console.error("Error loading movies:", error);
        } finally {
            setLoading(false);
        }
    }

    const filteredMovies = movies.filter(movie =>
        movie.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 border-b border-slate-200 pb-5">
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                            Explore Movies
                        </h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Discover your next favorite film
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="w-full md:w-80 relative">
                        <input
                            type="text"
                            placeholder="Search movies..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full pl-4 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl shadow-sm text-sm placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all duration-200"
                        />
                    </div>
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    </div>
                ) : filteredMovies.length > 0 ? (
                    /* 4-Column Grid System */
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {filteredMovies.map(movie => (
                            <div key={movie.id} className="transform hover:-translate-y-1 transition-all duration-200">
                                <MovieCard movie={movie} />
                            </div>
                        ))}
                    </div>
                ) : (
                    /* Clean Empty State */
                    <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300 shadow-sm">
                        <p className="text-slate-500 font-medium text-lg">No movies found</p>
                        <p className="text-slate-400 text-sm mt-1">Try adjusting your keywords.</p>
                    </div>
                )}
            </div>
             <Footer />
        </div>
        
    );
}

export default Movies;