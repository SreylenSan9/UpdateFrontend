// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import SeatLayout from "../components/SeatLayout";
// import { getSeatsByShowtime } from "../services/seatService";

// function SeatSelection() {
//     const { showtimeId } = useParams();
//     const navigate = useNavigate();

//     const [seats, setSeats] = useState([]);
//     const [selectedSeats, setSelectedSeats] = useState([]);

//     useEffect(() => {
//         async function loadSeats() {
//             const response = await getSeatsByShowtime(showtimeId);
//             setSeats(response.data || response);
//         }

//         loadSeats();
//     }, [showtimeId]);

//     function continueBooking() {
//         navigate("/checkout", {
//             state: {
//                 showtimeId,
//                 seatIds: selectedSeats.map(item => item.id)
//             }
//         });
//     }

//     return (
//         <>
//             <Navbar />

//             <div className="max-w-4xl mx-auto p-8">
//                 <h1 className="text-3xl font-bold mb-6">Select Your Seat</h1>

//                 <div className="bg-gray-800 text-white text-center py-3 rounded mb-8">
//                     SCREEN
//                 </div>

//                 <SeatLayout
//                     seats={seats}
//                     selectedSeats={selectedSeats}
//                     setSelectedSeats={setSelectedSeats}
//                 />

//                 <p className="mt-6 mb-4">
//                     Selected: <strong>{selectedSeats.length}</strong> Seats
//                 </p>

//                 <button
//                     onClick={continueBooking}
//                     disabled={selectedSeats.length === 0}
//                     className="bg-purple-600 text-white px-6 py-3 rounded disabled:bg-gray-400"
//                 >
//                     Continue
//                 </button>
//             </div>
//         </>
//     );
// }

// export default SeatSelection;


import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import SeatLayout from "../components/SeatLayout";
import Footer from "../components/Footer";
import { getSeatsByShowtime } from "../services/seatService";

function SeatSelection() {
    const { showtimeId } = useParams();
    const navigate = useNavigate();

    const [seats, setSeats] = useState([]);
    const [selectedSeats, setSelectedSeats] = useState([]);

    useEffect(() => {
        async function loadSeats() {
            const response = await getSeatsByShowtime(showtimeId);
            setSeats(response.data || response);
        }

        loadSeats();
    }, [showtimeId]);

    function continueBooking() {
        navigate("/checkout", {
            state: {
                showtimeId,
                seatIds: selectedSeats.map(item => item.id)
            }
        });
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between antialiased">
            <div>
                <Navbar />

                {/* Main Content Area */}
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
                    
                    {/* Centered Premium Header Container */}
                    <div className="text-center max-w-xl mx-auto mb-14 space-y-5">
                        <div className="space-y-1.5">
                            <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                                Choose Seats
                            </h1>
                            <p className="text-sm font-medium text-slate-400">
                                Premium screen hall ticketing layout
                            </p>
                        </div>
                        
                        {/* Prominent, Re-centered Progress Breadcrumb Pipeline */}
                        <div className="flex items-center justify-center gap-4 text-sm font-extrabold tracking-wide uppercase pt-2">
                            <span className="flex items-center gap-2.5 bg-purple-600 text-white px-5 py-2 rounded-full shadow-md shadow-purple-500/20 text-xs sm:text-sm">
                                <span className="bg-white text-purple-700 h-5 w-5 rounded-full flex items-center justify-center text-xs font-black">1</span>
                                Seats
                            </span>
                            
                            <div className="w-12 h-[2px] bg-slate-200" />
                            
                            <span className="flex items-center gap-2.5 bg-white text-slate-400 border border-slate-200 px-5 py-2 rounded-full text-xs sm:text-sm">
                                <span className="bg-slate-100 text-slate-400 h-5 w-5 rounded-full flex items-center justify-center text-xs font-black">2</span>
                                Checkout
                            </span>
                        </div>
                    </div>

                    {/* Master Layout Columns Split */}
                    <div className="grid lg:grid-cols-12 gap-8 items-start">
                        
                        {/* Left Box (Cols 1-8): Theater Screen & Grid Layout Mapping */}
                        <div className="lg:col-span-8 bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_-20px_rgba(148,163,184,0.12)] space-y-12">
                            
                            {/* Realistic Cinema Projector Screen Frame */}
                            <div className="relative w-full max-w-xl mx-auto pt-4">
                                <div className="h-2 w-full bg-gradient-to-r from-purple-300 via-purple-500 to-purple-300 rounded-full opacity-80" />
                                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-[85%] h-14 bg-gradient-to-b from-purple-500/10 via-purple-500/[0.02] to-transparent blur-xl pointer-events-none" />
                                <p className="text-center text-[10px] font-black tracking-[0.4em] uppercase text-purple-600/50 mt-3">
                                    STAGE / SCREEN
                                </p>
                            </div>

                            {/* Core Layout Mapping Grid Center Wrapper */}
                            <div className="overflow-x-auto pb-4 flex justify-center">
                                <div className="min-w-[440px] w-full flex justify-center transform scale-95 md:scale-100 transition-transform">
                                    <SeatLayout
                                        seats={seats}
                                        selectedSeats={selectedSeats}
                                        setSelectedSeats={setSelectedSeats}
                                    />
                                </div>
                            </div>

                            {/* Luxury Mini Custom Icon Legend */}
                            <div className="grid grid-cols-3 max-w-md mx-auto pt-6 border-t border-slate-100 text-center text-xs font-bold text-slate-500 gap-4">
                                <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-slate-50 transition-colors">
                                    <div className="w-5 h-5 rounded-lg bg-slate-100 border border-slate-200" />
                                    <span>Available</span>
                                </div>
                                <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-purple-50/50 transition-colors">
                                    <div className="w-5 h-5 rounded-lg bg-purple-600 shadow-md shadow-purple-500/30" />
                                    <span className="text-purple-600">Selected</span>
                                </div>
                                <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-slate-50 transition-colors">
                                    <div className="w-5 h-5 rounded-lg bg-slate-200 border border-slate-300 flex items-center justify-center text-[10px] text-slate-400 font-black">
                                        ✕
                                    </div>
                                    <span className="text-slate-400">Reserved</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Box (Cols 9-12): Dynamic Modular Checkout Ticket Receipt Sidebar */}
                        <div className="lg:col-span-4 bg-white border border-slate-200/60 rounded-3xl shadow-[0_20px_50px_-20px_rgba(148,163,184,0.12)] overflow-hidden lg:sticky lg:top-6">
                            
                            {/* Decorative Top Accent Stripe */}
                            <div className="h-2 bg-gradient-to-r from-purple-600 to-indigo-600" />
                            
                            <div className="p-6 sm:p-8 space-y-6">
                                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                    <h3 className="text-lg font-black text-slate-900 tracking-tight">
                                        Ticket Receipt
                                    </h3>
                                    <span className="text-[11px] font-black uppercase bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md">
                                        Live Summary
                                    </span>
                                </div>

                                {selectedSeats.length > 0 ? (
                                    <div className="space-y-6">
                                        {/* Dynamic Chips Box Layout */}
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">
                                                Selected Seats ({selectedSeats.length})
                                            </label>
                                            <div className="flex flex-wrap gap-2 max-h-[140px] overflow-y-auto pr-1">
                                                {selectedSeats.map(seat => (
                                                    <span key={seat.id} className="inline-flex items-center gap-1 bg-gradient-to-br from-purple-50 to-indigo-50/50 text-purple-700 border border-purple-100 px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm transition-all animate-in fade-in zoom-in-95 duration-150">
                                                        <span>💺</span>
                                                        {seat.name || `Seat ${seat.id}`}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Calculation Block */}
                                        <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 space-y-3 text-sm font-semibold text-slate-600">
                                            <div className="flex justify-between items-center">
                                                <span>Standard Admission</span>
                                                <span className="text-slate-900 font-bold">{selectedSeats.length}x</span>
                                            </div>
                                            <div className="border-t border-slate-200/60 pt-3 flex justify-between items-center text-slate-900">
                                                <span className="font-extrabold text-base">Total Units</span>
                                                <span className="font-black text-lg text-purple-600">{selectedSeats.length} Seats</span>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    /* High-End Clean Empty State Panel Layout */
                                    <div className="text-center py-12 px-4 border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/30">
                                        <div className="h-10 w-10 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-3 text-slate-400 text-lg">
                                            🎟️
                                        </div>
                                        <p className="text-sm font-bold text-slate-700">No Seats Allocated</p>
                                        <p className="text-xs text-slate-400 mt-1 max-w-[200px] mx-auto">
                                            Please click directly onto the map arrangement to reserve entry keys.
                                        </p>
                                    </div>
                                )}

                                {/* Main Interaction Booking CTA Action Button Trigger */}
                                <button
                                    onClick={continueBooking}
                                    disabled={selectedSeats.length === 0}
                                    className="w-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 bg-[size:200%_auto] hover:bg-right text-white font-bold text-xs uppercase tracking-wider py-4 rounded-2xl shadow-xl shadow-purple-600/10 active:scale-[0.99] disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-300"
                                >
                                    Proceed to Checkout
                                </button>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
            <Footer />
        </div>
    );
}

export default SeatSelection;