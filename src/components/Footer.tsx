export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-gray-800 pb-8">
          <div>
            <h2 className="text-2xl font-bold text-blue-400">Fundaclass Academy</h2>
            <p className="mt-2 text-gray-400 max-w-sm">
              Empowering students with 15 years of excellence in teaching and high-quality study materials.
            </p>
          </div>
          <div className="md:text-right text-gray-400">
            <p className="font-semibold text-white">Visit Our Institute</p>
            <p>Kendriya Vihar, Sector 56</p>
            <p>Gurugram, Haryana 122011</p>
          </div>
        </div>
        <p className="mt-8 text-sm text-gray-500 text-center">
          © {new Date().getFullYear()} Fundaclass Academy. All educational resources are for personal use only.
        </p>
      </div>
    </footer>
  );
}