import Navbar from "@/components/Navbar";
import "../globals.css";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="pt-10 max-w-7xl mx-auto px-6">{children}</main>
    </div>
  );
}
