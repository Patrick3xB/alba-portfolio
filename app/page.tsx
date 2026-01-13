import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-white text-neutral-900">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO TRIPLE COLUMN */}
      <section className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4 py-12">
        
        <div className="w-full h-[80vh] overflow-hidden rounded-md">
          <img
            src="/hero1.jpeg"
            alt="Hero 1"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full h-[80vh] overflow-hidden rounded-md">
          <img
            src="/hero2.jpeg"
            alt="Hero 2"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full h-[80vh] overflow-hidden rounded-md">
          <img
            src="/hero3.jpeg"
            alt="Hero 3"
            className="w-full h-full object-cover"
          />
        </div>

      </section>

      {/* FOOTER */}
      <footer className="w-full py-14 bg-neutral-50 text-center text-gray-700">
        <h2 className="text-xl tracking-wide mb-3">CONTACT</h2>
        <p className="mb-1">Alba Somada Obrero</p>
        <p className="mb-1">albasomadafotografia@gmail.com</p>
        <p>Tel: (+34) 627 87 45 33</p>
      </footer>
    </main>
  );
}
