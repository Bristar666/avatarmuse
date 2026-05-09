import { Footer } from "@/components/Footer";
import { HomeEditorial } from "@/components/HomeEditorial";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="ambient-bg min-h-screen text-zinc-100">
      <Navbar />
      <HomeEditorial />
      <Footer />
    </div>
  );
}
