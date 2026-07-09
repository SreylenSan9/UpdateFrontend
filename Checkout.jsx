// import { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import { createBooking } from "../services/bookingService";

// function Checkout() {
//     const location = useLocation();
//     const navigate = useNavigate();

//     const { showtimeId, seatIds } = location.state || {};

//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);

//     async function confirm() {
//         if (!showtimeId || !seatIds?.length) {
//             navigate("/showtimes");
//             return;
//         }

//         setError("");
//         setLoading(true);

//         try {
//             const response = await createBooking({
//                 showtimeId: Number(showtimeId),
//                 seatIds: seatIds.map(id => Number(id))
//             });

//             const booking = response.data || response;

//             navigate(`/payment/${booking.id || booking.bookingId}`, {
//                 state: { booking }
//             });
//         } catch (error) {
//             console.log(error);

//             setError(
//                 error.response?.data?.message ||
//                 error.response?.data?.error ||
//                 error.response?.data ||
//                 "Cannot confirm booking. Please try again."
//             );
//         } finally {
//             setLoading(false);
//         }
//     }

//     return (
//         <>
//             <Navbar />

//             <div className="max-w-xl mx-auto mt-10 bg-white p-8 rounded-xl shadow">
//                 <h1 className="text-3xl font-bold mb-5">Checkout</h1>

//                 <p className="mb-3">
//                     <strong>Showtime ID:</strong> {showtimeId}
//                 </p>

//                 <p className="mb-5">
//                     <strong>Seats:</strong> {seatIds?.join(", ")}
//                 </p>

//                 {error && (
//                     <p className="text-red-500 mb-4">{error}</p>
//                 )}

//                 <button
//                     onClick={confirm}
//                     disabled={loading}
//                     className="bg-purple-600 text-white px-6 py-3 rounded disabled:bg-gray-400"
//                 >
//                     {loading ? "Processing..." : "Confirm Booking"}
//                 </button>
//             </div>
//         </>
//     );
// }

// export default Checkout;

import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { createBooking } from "../services/bookingService";
import Footer from "../components/Footer";

function Checkout() {
    const location = useLocation();
    const navigate = useNavigate();

    const { showtimeId, seatIds } = location.state || {};

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function confirm() {
        if (!showtimeId || !seatIds?.length) {
            navigate("/showtimes");
            return;
        }

        setError("");
        setLoading(true);

        try {
            const response = await createBooking({
                showtimeId: Number(showtimeId),
                seatIds: seatIds.map(id => Number(id))
            });

            const booking = response.data || response;

            navigate(`/payment/${booking.id || booking.bookingId}`, {
                state: { booking }
            });
        } catch (error) {
            console.log(error);

            setError(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.response?.data ||
                "Cannot confirm booking. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between antialiased">
            <div>
                <Navbar />

                <div className="max-w-xl mx-auto px-4 pt-12 pb-24">
                    
                    {/* Centered Progress Header */}
                    <div className="text-center mb-10 space-y-4">
                        <div className="space-y-1">
                            <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                                Order Review
                            </h1>
                            <p className="text-sm font-medium text-slate-400">
                                Verify your selections before confirming reservation
                            </p>
                        </div>
                        
                        {/* Progress Breadcrumbs (Matching Step 2) */}
                        <div className="flex items-center justify-center gap-4 text-xs font-extrabold tracking-wide uppercase pt-1">
                            <span className="flex items-center gap-2 bg-white text-slate-400 border border-slate-200 px-4 py-1.5 rounded-full">
                                <span className="bg-slate-100 text-slate-400 h-4 w-4 rounded-full flex items-center justify-center text-[10px] font-black">1</span>
                                Seats
                            </span>
                            <div className="w-8 h-[2px] bg-slate-200" />
                            <span className="flex items-center gap-2 bg-purple-600 text-white px-4 py-1.5 rounded-full shadow-md shadow-purple-500/20">
                                <span className="bg-white text-purple-700 h-4 w-4 rounded-full flex items-center justify-center text-[10px] font-black">2</span>
                                Checkout
                            </span>
                        </div>
                    </div>

                    {/* Main Ticket Layout Box */}
                    <div className="bg-white border border-slate-200/60 rounded-3xl shadow-[0_20px_50px_-20px_rgba(148,163,184,0.12)] overflow-hidden">
                        
                        {/* Ticket Accent Header Bar */}
                        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 sm:px-8 py-5 text-white flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <span className="text-lg">🎟️</span>
                                <span className="font-black tracking-tight uppercase text-xs sm:text-sm">Reservation Summary</span>
                            </div>
                            <span className="bg-white/20 text-white font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md backdrop-blur-sm">
                                Secure Session
                            </span>
                        </div>

                        <div className="p-6 sm:p-8 space-y-6">
                            
                            {/* Metadata Selection Items */}
                            <div className="divide-y divide-slate-100">
                                <div className="pb-4 flex justify-between items-center text-sm">
                                    <span className="font-semibold text-slate-400 uppercase tracking-wider text-[11px]">Selected Session</span>
                                    <span className="font-bold text-slate-800 bg-slate-100 border border-slate-200/40 px-3 py-1 rounded-xl">
                                        Showtime #{showtimeId}
                                    </span>
                                </div>
                                
                                <div className="py-4 space-y-2">
                                    <span className="font-semibold text-slate-400 uppercase tracking-wider text-[11px] block">Allocated Seats ({seatIds?.length || 0})</span>
                                    <div className="flex flex-wrap gap-1.5">
                                        {seatIds?.map((id) => (
                                            <span key={id} className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 border border-purple-100/60 px-2.5 py-1 rounded-lg text-xs font-bold">
                                                💺 ID: {id}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Error Alert Box Layout */}
                            {error && (
                                <div className="bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl p-4 flex items-start gap-3 text-sm font-medium animate-in fade-in slide-in-from-top-2 duration-200">
                                    <span className="text-base leading-none">⚠️</span>
                                    <p className="leading-tight">{error}</p>
                                </div>
                            )}

                            {/* Interactive Booking Trigger Button */}
                            <button
                                onClick={confirm}
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-2xl shadow-xl shadow-purple-600/10 active:scale-[0.99] disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <span>Processing...</span>
                                    </>
                                ) : (
                                    <span>Confirm Booking</span>
                                )}
                            </button>

                        </div>
                    </div>

                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Checkout;