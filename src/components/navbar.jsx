// Import
import Logo from "../assets/logo.png"

// My-setup
export default function Navbar({ title, onClick }) {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            {title}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <a href="#hero" className="hover:text-indigo-600 transition">Home</a>
          <a href="#courses" className="hover:text-indigo-600 transition">Kursus</a>
          <a href="#faq" className="hover:text-indigo-600 transition">FAQ</a>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={onClick} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium transition shadow-sm shadow-indigo-200">
            Konsultasi
          </button>
        </div>
      </div>
    </nav>
  )
}