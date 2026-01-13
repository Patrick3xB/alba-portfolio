export default function LandingPage() {
  return (
    <div className="mb-20">
      {/* Triple hero layout */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <img src="/hero1.jpg" className="h-[85vh] object-cover w-full" />
        <img src="/hero2.jpg" className="h-[85vh] object-cover w-full" />
        <img src="/hero3.jpg" className="h-[85vh] object-cover w-full" />
      </section>

      {/* Contact section */}
      <footer className="text-center mt-20 text-sm text-gray-600">
        <p className="uppercase tracking-widest font-semibold">Contact</p>
        <p className="mt-2">Alba Somada Obrero</p>
        <p className="text-gray-500">albasomadafotografia@gmail.com</p>
        <p className="text-gray-500">Tel: (+34) 627 87 45 33</p>
      </footer>
    </div>
  );
}
