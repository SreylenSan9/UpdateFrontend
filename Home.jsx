// import { useEffect, useState } from "react";
// import { Navigate } from "react-router-dom";

// import Navbar from "../components/Navbar";
// import CategoryCard from "../components/CategoryCard";
// import MovieCard from "../components/MovieCard";
// import ShowtimeCard from "../components/ShowtimeCard";
// import Loading from "../components/Loading";
// import useAuth from "../hooks/useAuth";

// import { getCategories } from "../services/categoryService";
// import { getMovies } from "../services/movieService";
// import { getShowtimes } from "../services/showtimeService";

// function Home() {
//     const { user, authLoading } = useAuth();
//     const [categories, setCategories] = useState([]);
//     const [movies, setMovies] = useState([]);
//     const [showtimes, setShowtimes] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         if (authLoading || user?.role === "ADMIN") return;

//         fetchData();
//     }, [authLoading, user]);

//     if (authLoading) return <Loading />;
//     if (user?.role === "ADMIN") return <Navigate to="/admin" replace />;

//     async function fetchData() {
//         try {
//             const categoryData = await getCategories();
//             const movieData = await getMovies();
//             const showtimeData = await getShowtimes();

//             setCategories(categoryData.data || categoryData);
//             setMovies(movieData.data || movieData);
//             setShowtimes(showtimeData.data || showtimeData);
//         } catch (error) {
//             console.log(error);
//         } finally {
//             setLoading(false);
//         }
//     }

//     if (loading) return <Loading />;

//     return (
//         <div className="min-h-screen bg-slate-50">
//             <Navbar />

//             <section className="bg-gradient-to-r from-purple-700 to-blue-600 text-white py-24 px-10">
//                 <h1 className="text-5xl font-bold">Book Your Movie Ticket</h1>
//                 <p className="mt-5 text-lg">Enjoy your favorite movies with easy online booking.</p>
//             </section>

//             <section className="max-w-7xl mx-auto px-6 py-12">
//                 <h2 className="text-3xl font-bold mb-6">Categories</h2>
//                 <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
//                     {categories.map(category => (
//                         <CategoryCard key={category.id} category={category} />
//                     ))}
//                 </div>
//             </section>

//             <section className="max-w-7xl mx-auto px-6 py-12">
//                 <h2 className="text-3xl font-bold mb-6">Movies</h2>
//                 <div className="grid md:grid-cols-3 gap-8">
//                     {movies.map(movie => (
//                         <MovieCard key={movie.id} movie={movie} />
//                     ))}
//                 </div>
//             </section>

//             <section className="max-w-7xl mx-auto px-6 py-12">
//                 <h2 className="text-3xl font-bold mb-6">Showtime</h2>
//                 <div className="grid md:grid-cols-3 gap-8">
//                     {showtimes.map(show => (
//                         <ShowtimeCard key={show.id} showtime={show} />
//                     ))}
//                 </div>
//             </section>
//         </div>
//     );
// }

// export default Home;


import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import CategoryCard from "../components/CategoryCard";
import MovieCard from "../components/MovieCard";
import ShowtimeCard from "../components/ShowtimeCard";
import Loading from "../components/Loading";
import useAuth from "../hooks/useAuth";
import Footer from "../components/Footer";

import { getCategories } from "../services/categoryService";
import { getMovies } from "../services/movieService";
import { getShowtimes } from "../services/showtimeService";
import { getAssetUrl } from "../utils/url";

function Home() {
    const { user, authLoading } = useAuth();
    const [categories, setCategories] = useState([]);
    const [movies, setMovies] = useState([]);
    const [showtimes, setShowtimes] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // State to handle slideshow rotation
    const [currentBgIndex, setCurrentBgIndex] = useState(0);

    useEffect(() => {
        if (authLoading || user?.role === "ADMIN") return;

        fetchData();
    }, [authLoading, user]);

    // Timer effect to rotate background every 6 seconds
    useEffect(() => {
        if (movies.length === 0) return;

        const interval = setInterval(() => {
            setCurrentBgIndex((prevIndex) => (prevIndex + 1) % movies.length);
        }, 6000);

        return () => clearInterval(interval);
    }, [movies]);

    if (authLoading) return <Loading />;
    if (user?.role === "ADMIN") return <Navigate to="/admin" replace />;

    async function fetchData() {
        try {
            const categoryData = await getCategories();
            const movieData = await getMovies();
            const showtimeData = await getShowtimes();

            setCategories(categoryData.data || categoryData);
            setMovies(movieData.data || movieData);
            setShowtimes(showtimeData.data || showtimeData);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <Loading />;

    // Helper variable to grab the current active movie info for the hero highlights
    const featuredMovie = movies[currentBgIndex];

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />

            {/* Immersive Cinematic Hero Section - Expanded height for large displays */}
            <section className="relative h-[600px] lg:h-[680px] flex items-center overflow-hidden bg-slate-950 text-white px-6 md:px-16">
                
                {/* 1. Background Layers Container (Cross-Dissolving + Ultra Soft Zoom) */}
                <div className="absolute inset-0 z-0">
                    {movies.map((movie, index) => (
                        <div
                            key={movie.id}
                            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                                index === currentBgIndex 
                                    ? "opacity-25 scale-100 blur-[6px]" 
                                    : "opacity-0 scale-105 blur-[15px]"
                            }`}
                        >
                            <img
                                src={getAssetUrl(movie.posterUrl)}
                                alt=""
                                className="w-full h-full object-cover brightness-50"
                            />
                        </div>
                    ))}
                </div>

                {/* 2. Professional Dark Layer Gradients tuned for 50/50 split layout */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />

                {/* 3. Balanced 50/50 Foreground Grid Layout */}
                <div className="relative z-20 w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center h-full">
                    
                    {/* Left Half: Title & Metadata Content */}
                    <div className="space-y-6 flex flex-col justify-center">
                        <div className="w-fit inline-flex items-center gap-2 bg-blue-500/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase">
                            <span className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            Now Booking
                        </div>
                        
                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                                Book Your <br />
                                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                    Movie Tickets
                                </span>
                            </h1>
                            <p className="text-slate-400 text-base md:text-lg max-w-lg font-medium leading-relaxed">
                                Skip the lines! Experience the ultimate cinematic journey right from the best seats in the house.
                            </p>
                        </div>

                        {/* Animated metadata panel synced to active slide background */}
                        {featuredMovie && (
                            <div className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md max-w-md transition-all duration-500">
                                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Featured Spotlight</p>
                                <h3 className="text-xl font-bold text-white mt-1">{featuredMovie.title}</h3>
                                <div className="flex gap-4 text-sm text-blue-400 font-semibold mt-2">
                                    <span>🎭 {featuredMovie.genre}</span>
                                    <span>⭐ {featuredMovie.rating}</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Half: Floating Spotlight Card (Clean 50% split) */}
                    {featuredMovie && (
                        <div className="hidden md:flex justify-center items-center h-full">
                            <Link 
                                to={`/movie/${featuredMovie.id}`}
                                className="group/hero relative w-80 lg:w-[360px] aspect-[2/3] rounded-2xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] border border-white/10 transform hover:scale-[1.03] transition-all duration-500 ease-out bg-slate-900"
                            >
                                <img
                                    src={getAssetUrl(featuredMovie.posterUrl)}
                                    alt={featuredMovie.title}
                                    className="w-full h-full object-cover group-hover/hero:scale-105 transition-transform duration-700 ease-out"
                                Dino />
                                
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90 z-10" />
                                
                                <div className="absolute bottom-0 inset-x-0 p-6 z-20 transform translate-y-2 group-hover/hero:translate-y-0 transition-transform duration-300">
                                    <span className="px-3 py-1 text-xs bg-blue-600 font-bold rounded text-white uppercase tracking-wider shadow-md">
                                        Get Tickets
                                    </span>
                                    <h4 className="text-xl lg:text-2xl font-extrabold text-white mt-2 group-hover/hero:text-blue-400 transition-colors drop-shadow-md line-clamp-1">
                                        {featuredMovie.title}
                                    </h4>
                                </div>
                            </Link>
                        </div>
                    )}
                </div>

                {/* 4. Automatic Slide Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-30">
                    <div 
                        key={currentBgIndex} 
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-slideProgress"
                        style={{ animationDuration: '6000ms', animationTimingFunction: 'linear' }}
                    />
                </div>
            </section>

            {/* Categories Section */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                <h2 className="text-3xl font-bold mb-6 text-slate-800 tracking-tight">Browse Categories</h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
                    {categories.map(category => (
                        <CategoryCard key={category.id} category={category} />
                    ))}
                </div>
            </section>

            {/* Movies Section */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                <h2 className="text-3xl font-bold mb-6 text-slate-800 tracking-tight">Now Showing</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {movies.map(movie => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            </section>

            {/* Showtime Section */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                <h2 className="text-3xl font-bold mb-6 text-slate-800 tracking-tight">Available Showtimes</h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {showtimes.map(show => (
                        <ShowtimeCard key={show.id} showtime={show} />
                    ))}
                </div>
            </section>
            <Footer />
        </div>
    );
}

export default Home;