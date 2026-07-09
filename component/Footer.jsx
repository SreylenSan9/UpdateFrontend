import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <Link to="/" className="text-2xl font-bold text-white flex items-center gap-2">
            🎬 <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Cinema+</span>
          </Link>
          <p className="text-sm leading-relaxed">
            Experience the ultimate cinematic journey. Book your favorite movies effortlessly online.
          </p>
        </div>

        {/* Quick Navigation Links */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Navigation</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" className="hover:text-purple-400 transition-colors">Home</Link></li>
            <li><Link to="/movies" className="hover:text-purple-400 transition-colors">Movies</Link></li>
            <li><Link to="/showtimes" className="hover:text-purple-400 transition-colors">Showtimes</Link></li>
            <li><Link to="/my-booking" className="hover:text-purple-400 transition-colors">My Booking</Link></li>
          </ul>
        </div>

        {/* Contact/Support Info */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Support</h4>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-center gap-2">📍 Phnom Penh, Cambodia</li>
            <li className="flex items-center gap-2">📞 +855 12 345 678</li>
            <li className="flex items-center gap-2">✉️ support@cinemaplus.com</li>
          </ul>
        </div>

      </div>

      {/* Copyright Sub-footer */}
      <div className="border-t border-slate-800 bg-slate-950/50 py-6 text-center text-xs">
        <p>© {new Date().getFullYear()} Cinema+. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;