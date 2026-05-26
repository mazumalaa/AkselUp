// Import
import Logo from "../assets/logo.png"

// My-setup
export default function Navbar({ title, onClick }) {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span data-aos="zoom-in" data-aos-duration="500" className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            {title}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <a data-aos="zoom-in" data-aos-duration="600" href="#hero" className="hover:text-indigo-600 transition">Home</a>
          <a data-aos="zoom-in" data-aos-delay="200" data-aos-duration="600" href="#courses" className="hover:text-indigo-600 transition">Kursus</a>
          <a data-aos="zoom-in" data-aos-delay="400" data-aos-duration="600" href="#faq" className="hover:text-indigo-600 transition">FAQ</a>
        </div>

        <div className="flex items-center gap-4">
          <button data-aos="zoom-in" data-aos-duration="500" onClick={onClick} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium transition shadow-sm shadow-indigo-200">
            Konsultasi
          </button>
        </div>
      </div>
    </nav>
  )
}