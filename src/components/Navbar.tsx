import { useState } from "react";
import { Menu, X, Home, Info, Briefcase, TrendingUp, FolderOpen, MessageSquare, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { id: "beranda", label: "Beranda", icon: Home },
  { id: "tentang", label: "Tentang", icon: Info },
  { id: "layanan", label: "Layanan", icon: Briefcase },
  { id: "keuntungan", label: "Keuntungan", icon: TrendingUp },
  { id: "portfolio", label: "Portfolio", icon: FolderOpen },
  { id: "testimoni", label: "Testimoni", icon: MessageSquare },
  { id: "kontak", label: "Kontak", icon: Phone },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");

  const scrollToSection = (id: string) => {
    setActive(id);
    if (id === "beranda") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
    setOpen(false);
  };

  const handleGetStarted = () => {
    // Nomor WhatsApp admin (format: 62 untuk Indonesia, tanpa +, -, atau spasi)
    const phoneNumber = "6287837128688"; // Ganti dengan nomor admin yang sebenarnya
    const message = encodeURIComponent("Halo, saya tertarik dengan layanan Ufuk Hijau Energi. Bisa minta informasi lebih lanjut?");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        <button 
          onClick={() => scrollToSection("beranda")}
          className="flex items-center group"
        >
          <img 
            src="/logo.png" 
            alt="Ufuk Hijau Energi" 
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </button>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-2">
          {navLinks.map((link) => {
            const IconComponent = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  active === link.id
                    ? "bg-green-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {active === link.id && <IconComponent className="h-4 w-4" />}
                {link.label}
              </button>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center">
          <Button 
            onClick={handleGetStarted}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile toggle */}
        <div className="lg:hidden flex items-center">
          <button
            className="text-gray-700 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 py-4 shadow-lg">
          {navLinks.map((link) => {
            const IconComponent = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`flex items-center gap-2 w-full text-left py-3 px-4 rounded-lg font-medium transition-colors ${
                  active === link.id
                    ? "bg-green-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {active === link.id && <IconComponent className="h-4 w-4" />}
                {link.label}
              </button>
            );
          })}
          <Button 
            onClick={handleGetStarted}
            className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white"
          >
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
