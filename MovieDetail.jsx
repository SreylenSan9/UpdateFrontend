// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import ShowtimeCard from "../components/ShowtimeCard";
// import { getAssetUrl } from "../utils/url";
// import { getMovieById } from "../services/movieService";
// import { getShowtimeByMovie } from "../services/showtimeService";

// import Footer from "../components/Footer";

// function MovieDetail() {
//     const { id } = useParams();

//     const [movie, setMovie] = useState(null);
//     const [showtimes, setShowtimes] = useState([]);

//     useEffect(() => {
//         async function load() {
//             const movieData = await getMovieById(id);
//             const showData = await getShowtimeByMovie(id);

//             setMovie(movieData.data || movieData);
//             setShowtimes(showData.data || showData);
//         }

//         load();
//     }, [id]);

//     return (
//         <>
//             <Navbar />

//             {movie && (
//                 <div className="max-w-6xl mx-auto p-6">
//                     <img
//                         src={getAssetUrl(movie.posterUrl)}
//                         alt={movie.title}
//                         className="rounded-2xl h-96 object-cover"
//                     />

//                     <h1 className="text-3xl font-bold mt-6">{movie.title}</h1>

//                     <p className="mt-4">{movie.description}</p>

//                     <p className="mt-2">
//                         <strong>Genre:</strong> {movie.genre}
//                     </p>

//                     <p className="mt-2">
//                         <strong>Rating:</strong> {movie.rating}
//                     </p>

//                     <h2 className="text-2xl font-bold mt-8 mb-4">Showtimes</h2>

//                     <div className="grid md:grid-cols-2 gap-6">
//                         {showtimes.map(show => (
//                             <ShowtimeCard
//                                 key={show.id}
//                                 showtime={show}
//                             />
//                         ))}
//                     </div>
                   
//                 </div>
                
//             )}
//               <Footer />
//         </>
//     );
// }

// export default MovieDetail;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import ShowtimeCard from "../components/ShowtimeCard";
import { getAssetUrl } from "../utils/url";
import { getMovieById } from "../services/movieService";
import { getShowtimeByMovie } from "../services/showtimeService";
import Footer from "../components/Footer";

function MovieDetail() {
    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [showtimes, setShowtimes] = useState([]);

    useEffect(() => {
        async function load() {
            const movieData = await getMovieById(id);
            const showData = await getShowtimeByMovie(id);

            setMovie(movieData.data || movieData);
            setShowtimes(showData.data || showData);
        }

        load();
    }, [id]);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between">
            <div>
                <Navbar />

                {movie && (
                    <div className="relative w-full">
                        
                        {/* 1. Immersive Light-Themed Backdrop Banner */}
                        <div className="absolute top-0 left-0 w-full h-[450px] md:h-[550px] z-0 select-none pointer-events-none overflow-hidden hidden sm:block">
                            <img
                                src={getAssetUrl(movie.posterUrl)}
                                alt=""
                                className="w-full h-full object-cover blur-3xl opacity-20 scale-110 object-top brightness-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/60 to-transparent" />
                        </div>

                        {/* 2. Main Content Layout Container */}
                        <div className="relative max-w-6xl mx-auto px-6 md:px-12 pt-10 md:pt-20 pb-24 z-10 space-y-12">
                            
                            {/* Top Block: Poster & Movie Details Row */}
                            <div className="flex flex-col md:flex-row gap-10 lg:gap-14 items-start">
                                
                                {/* Left Column: Floating Poster Card */}
                                <div className="w-full md:w-1/3 max-w-[320px] mx-auto md:mx-0 flex-shrink-0">
                                    <div className="aspect-[2/3] rounded-3xl overflow-hidden shadow-[0_20px_40px_-15px_rgba(15,23,42,0.15)] border border-white relative bg-white p-2">
                                        <img
                                            src={getAssetUrl(movie.posterUrl)}
                                            alt={movie.title}
                                            className="w-full h-full object-cover rounded-2xl"
                                        />
                                    </div>
                                </div>

                                {/* Right Column: Core Movie Information */}
                                <div className="w-full md:w-2/3 space-y-6">
                                    <div className="space-y-4">
                                        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
                                            {movie.title}
                                        </h1>
                                        
                                        {/* Clean Content Badges */}
                                        <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold tracking-wide">
                                            <span className="bg-purple-100 text-purple-700 border border-purple-200/40 px-3 py-1.5 rounded-xl shadow-sm">
                                                🎭 {movie.genre}
                                            </span>
                                            <span className="bg-amber-50 text-amber-700 border border-amber-200/60 px-3 py-1.5 rounded-xl shadow-sm flex items-center gap-1">
                                                ⭐ {movie.rating} Rating
                                            </span>
                                            <span className="bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1.5 rounded-xl shadow-sm">
                                                ✓ Subtitles Included
                                            </span>
                                        </div>
                                    </div>

                                    {/* Synopsis Block */}
                                    <div className="space-y-2 max-w-2xl">
                                        <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Synopsis</h3>
                                        <p className="text-slate-600 text-base md:text-lg leading-relaxed font-normal">
                                            {movie.description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* 3. Full Width Screenings Section Below the Image / Row content */}
                            <div className="border-t border-slate-200/80 pt-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="flex h-2.5 w-2.5 relative">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-600"></span>
                                    </span>
                                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                                        Available Screenings
                                    </h2>
                                    <span className="bg-white border border-slate-200 text-slate-500 font-bold text-xs px-2.5 py-0.5 rounded-full shadow-sm">
                                        {showtimes.length} Sessions
                                    </span>
                                </div>

                                {showtimes.length > 0 ? (
                                    /* Grid spreads across full block column layout smoothly */
                                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                                        {showtimes.map(show => (
                                            <div key={show.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-purple-200 transition-all duration-300">
                                                <ShowtimeCard showtime={show} />
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center shadow-sm">
                                        <svg className="w-8 h-8 text-slate-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <p className="text-sm font-semibold text-slate-400">
                                            No screenings are scheduled for this movie layout today.
                                        </p>
                                    </div>
                                )}
                            </div>

                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
}

export default MovieDetail;