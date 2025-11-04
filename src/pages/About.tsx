import React from 'react';
// Import foto dari folder assets/images/
import profilvita from '../assets/images/profilvita.jpeg';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto bg-gradient-to-br from-blue-100 to-blue-200 shadow-2xl p-8 rounded-2xl mt-8 border-2 border-blue-300">
      <div className="text-center mb-8">
        {/* Foto profil */}
        <div className="w-32 h-32 mx-auto mb-4 border-4 border-white shadow-lg rounded-full overflow-hidden">
          <img 
            src={profilvita} 
            alt="profilvita" 
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent mb-2">
          Vitaaa
        </h3>
        <p className="text-blue-800 font-semibold text-lg">Mahasiswa Sistem Informasi | Universitas Klabat</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Kolom Kiri */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl shadow-lg border-l-4 border-blue-500 hover:shadow-xl transition-all">
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white">👤</span>
              </div>
              <h4 className="font-bold text-blue-900">Informasi Pribadi</h4>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-blue-800">Nama Lengkap</span>
                <span className="text-blue-900 font-medium">Ratag, Juneta Kafita</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-blue-800">TTL</span>
                <span className="text-blue-900">Tumpaan, 03 Juni 2004</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-lg border-l-4 border-blue-600 hover:shadow-xl transition-all">
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                <span className="text-white">🎓</span>
              </div>
              <h4 className="font-bold text-blue-900">Pendidikan</h4>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-blue-800">Universitas</span>
                <span className="text-blue-900">Universitas Klabat</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-blue-800">Fakultas</span>
                <span className="text-blue-900">Ilmu Komputer</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-blue-800">Program Studi</span>
                <span className="text-blue-900">Sistem Informasi</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-blue-800">NIM</span>
                <span className="text-blue-900 font-mono">105012310037</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-blue-800">Semester</span>
                <span className="px-3 py-1 bg-blue-500 text-white rounded-full text-sm font-bold shadow-md">
                  Semester 5
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl shadow-lg border-l-4 border-indigo-500 hover:shadow-xl transition-all">
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white">⭐</span>
              </div>
              <h4 className="font-bold text-indigo-900">Status & Minat</h4>
            </div>
            <div className="space-y-4">
              <div>
                <span className="font-semibold text-blue-800 block mb-2">Status</span>
                <span className="px-4 py-2 bg-blue-500 text-white rounded-full text-sm font-bold shadow-md">
                  🎯 Mahasiswa Aktif
                </span>
              </div>
              <div>
                <span className="font-semibold text-blue-800 block mb-2">Hobi</span>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium border border-blue-300">
                    📚 Membaca
                  </span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium border border-indigo-300">
                    🎵 Mendengar Musik
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* About Me Section */}
          <div className="bg-white p-5 rounded-xl shadow-lg border-l-4 border-blue-400 hover:shadow-xl transition-all">
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center mr-3">
                <span className="text-white">💫</span>
              </div>
              <h4 className="font-bold text-blue-900">About Me</h4>
            </div>
            <div className="space-y-3 text-sm text-blue-900 leading-relaxed">
              <p className="flex items-start">
                <span className="text-blue-600 mr-2 font-bold">👋</span>
                Halo! Saya Juneta Kafita Ratag biasa di panggil vita, saya mahasiswa Sistem Informasi di Universitas Klabat yang passionate dalam dunia teknologi dan programming.
              </p>
              <p className="flex items-start">
                <span className="text-blue-600 mr-2 font-bold">🎓</span>
                Saat ini di Semester 5 dan sedang mendalami pengembangan web modern dengan fokus pada React.js, JavaScript, dan UI/UX Design.
              </p>
              <p className="flex items-start">
                <span className="text-blue-600 mr-2 font-bold">💡</span>
                Tertarik dengan bagaimana teknologi dapat memecahkan masalah sehari-hari melalui aplikasi web yang user-friendly dan responsive.
              </p>
              <p className="flex items-start">
                <span className="text-blue-600 mr-2 font-bold">🎵</span>
                Pecinta musik dan buku. Percaya bahwa musik adalah inspirasi terbaik saat coding, dan membaca adalah cara terbaik untuk terus belajar.
              </p>
              <p className="flex items-start">
                <span className="text-blue-600 mr-2 font-bold">🚀</span>
                Bercita-cita menjadi Full-Stack Developer yang dapat menciptakan solusi digital impactful bagi masyarakat.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Section */}
      <div className="mt-8 text-center">
        <div className="bg-gradient-to-r from-blue-400 to-blue-600 p-6 rounded-2xl border-2 border-blue-500 shadow-lg">
          <p className="text-white italic text-lg font-medium">
            "Keep learning, keep growing, and let music be the soundtrack of your journey"
          </p>
          <p className="text-blue-100 mt-2 font-semibold">- Vitaaa</p>
        </div>
      </div>
    </div>
  );
};

export default About;