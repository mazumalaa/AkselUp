// src/App.jsx
import React, { useState } from 'react';
import { CATEGORIES, COURSES, FAQS } from './db/data.js';
import Navbar from './components/navbar.jsx';
import Footer from './components/footer.jsx';
import useSendWhatsapp from './hooks/sendWa.js';

export default function App() {
  // State untuk filter kursus
  const [activeCategory, setActiveCategory] = useState("Semua");

  // State untuk melacak FAQ mana yang sedang terbuka (menyimpan index FAQ)
  const [openFaq, setOpenFaq] = useState(null);

  // Logika memfilter kursus berdasarkan kategori yang dipilih
  const filteredCourses = activeCategory === "Semua"
    ? COURSES
    : COURSES.filter(course => course.category === activeCategory);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Hook untuk melakukan sendWA
  const { handleBuyCourse, handleCareerConsultation } = useSendWhatsapp()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-500 selection:text-white">

      {/* 1. NAVBAR */}
      <Navbar title={'AkselUp'} onClick={handleCareerConsultation} />

      {/* 2. HERO SECTION */}
      <section data-aos="fade-down" data-aos-duration="800" id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center md:text-left">
          <span className="inline-block bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full">
            🚀 Investasi Terbaik Untuk Masa Depanmu
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
            Kuasai Skill Digital Bersama <span className="text-indigo-600">Praktisi Ahli</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg mx-auto md:mx-0">
            Akses ratusan kelas pemrograman, desain, dan data science yang dirancang khusus untuk kebutuhan industri saat ini.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#courses" className="bg-indigo-600 hover:bg-indigo-700 text-white text-center px-8 py-4 rounded-xl font-medium transition shadow-lg shadow-indigo-200">
              Jelajahi Kursus
            </a>
            <button className="border border-slate-300 hover:bg-slate-100 text-slate-700 px-8 py-4 rounded-xl font-medium transition">
              Konsultasi Karir
            </button>
          </div>
        </div>
        <div className="relative flex justify-center">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl blur opacity-30 animate-pulse"></div>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80"
            alt="Belajar Online"
            className="relative rounded-2xl shadow-xl object-cover w-full max-w-lg h-[350px] md:h-[450px]"
          />
        </div>
      </section>

      {/* 3. COURSES SECTION (Dengan Fitur Filter) */}
      <section data-aos="fade-up" data-aos-duration="800" id="courses" className="bg-white py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Kelas Terpopuler Saat Ini</h2>
            <p className="text-slate-500">Pilih kategori yang ingin kamu pelajari hari ini</p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${activeCategory === category
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Kursus */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <div key={course.id} data-aos="zoom-in" data-aos-duration="600" className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-medium px-2.5 py-1 rounded-md text-slate-700">
                    {course.level}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">{course.category}</span>
                    <h3 className="font-bold text-slate-800 line-clamp-2 group-hover:text-indigo-600 transition">
                      {course.title}
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <span>{course.instructor}</span>
                      <div className="flex items-center gap-1 text-amber-500 font-medium">
                        ⭐ <span>{course.rating}</span>
                      </div>
                    </div>
                    <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                      <span className="text-lg font-bold text-slate-900">{course.price}</span>
                      <button onClick={() => handleBuyCourse(course.title, course.price)} className="bg-slate-900 hover:bg-indigo-600 text-white text-xs font-medium px-3 py-2 rounded-lg transition">
                        Beli Kelas
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ SECTION (Dengan Fitur Accordion) */}
      <section data-aos="fade-up" data-aos-duration="800" id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Pertanyaan Umum (FAQ)</h2>
          <p className="text-slate-500">Punya pertanyaan? Mungkin jawaban di bawah ini bisa membantumu</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div key={index} className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full text-left px-6 py-5 font-medium text-slate-800 flex items-center justify-between hover:bg-slate-50/50 transition gap-4"
              >
                <span>{faq.question}</span>
                <span className={`text-xl text-slate-400 transition-transform duration-200 ${openFaq === index ? 'rotate-180 text-indigo-600' : ''}`}>
                  ▼
                </span>
              </button>
              <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaq === index ? 'max-h-40 border-t border-slate-100' : 'max-h-0'
                }`}>
                <p className="p-6 text-slate-600 leading-relaxed text-sm bg-slate-50/50">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FOOTER */}
      <Footer>
        <p>&copy; 2026 AkselUp. Dibuat untuk latihan React + Tailwind CSS.</p>
      </Footer>
    </div>
  );
}