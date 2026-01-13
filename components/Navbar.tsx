export default function Home() {
  return (
    <main className="w-full min-h-screen bg-white text-neutral-900">

      {/* NAVBAR — compacto, elegante, centrado */}
      <header className="w-full border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          {/* LOGO */}
          <img
            src="/somada-logo.png"
            alt="Somada Fotografía"
            className="h-10 object-contain"
          />

          {/* NAVIGATION */}
          <nav className="flex gap-10 text-[15px] tracking-wide font-light uppercase text-gray-700">
            <a href="/site/fashion" className="hover:text-black transition">Fashion</a>
            <a href="/site/beauty" className="hover:text-black transition">Beauty</a>
            <a href="/site/brand" className="hover:text-black transition">Brand</a>
            <a href="/site/portrait" className="hover:text-black transition">Portrait</a>
          </nav>

        </div>
      </header>

      {/* HERO TRIPLE COLUMN */}
      <section className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 px-4 py-10">
        <div className="w-full h-[80vh] overflow-hidden rounded-md">
          <img
            src="/hero1.jpeg"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full h-[80vh] overflow-hidden rounded-md">
          <img
            src="/hero2.jpeg"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full h-[80vh] overflow-hidden rounded-md">
          <img
            src="/hero3.jpeg"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-14 bg-neutral-50 text-center text-gray-700">
        <h2 className="text-xl tracking-wide mb-2">CONTACT</h2>
        <p>Alba Somada Obrero</p>
        <p>albasomadafotografia@gmail.com</p>
        <p>Tel: (+34) 627 87 45 33</p>
      </footer>

    </main>
  );
}
