import { Instagram, Linkedin, MessageCircle } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    if (id === "beranda") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-green-50 to-green-100 text-gray-800 py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <button 
              onClick={() => scrollToSection("beranda")}
              className="flex items-center mb-6 group"
            >
              <img 
                src="/logo.png" 
                alt="Ufuk Hijau Energi" 
                className="h-16 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </button>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              Solusi instalasi panel surya terpercaya di Solo. Wujudkan masa depan yang lebih hijau dan hemat energi.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex gap-3">
              <a 
                href="https://www.instagram.com/ufukhijau/?utm_source=qr&igsh=cDNwNHRvdmZybGJw" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-all shadow-md hover:shadow-lg"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a 
                href="https://id.linkedin.com/company/pt-ufuk-hijau-energi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-all shadow-md hover:shadow-lg"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a 
                href="https://wa.me/6287837128688" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-all shadow-md hover:shadow-lg"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Perusahaan */}
          <div>
            <h4 className="font-bold text-lg mb-5 text-green-700">Perusahaan</h4>
            <div className="flex flex-col gap-3 text-base text-gray-600">
              <button onClick={() => scrollToSection("tentang")} className="text-left hover:text-green-600 transition-colors">Tentang Kami</button>
              <button onClick={() => scrollToSection("layanan")} className="text-left hover:text-green-600 transition-colors">Layanan</button>
              <button onClick={() => scrollToSection("portfolio")} className="text-left hover:text-green-600 transition-colors">Portofolio</button>
              <button onClick={() => scrollToSection("testimoni")} className="text-left hover:text-green-600 transition-colors">Testimoni</button>
            </div>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="font-bold text-lg mb-5 text-green-700">Layanan</h4>
            <div className="flex flex-col gap-3 text-base text-gray-600">
              <button onClick={() => scrollToSection("layanan")} className="text-left hover:text-green-600 transition-colors">Instalasi Rumah</button>
              <button onClick={() => scrollToSection("layanan")} className="text-left hover:text-green-600 transition-colors">Instalasi Komersial</button>
              <button onClick={() => scrollToSection("layanan")} className="text-left hover:text-green-600 transition-colors">Konsultasi PLTS</button>
              <button onClick={() => scrollToSection("layanan")} className="text-left hover:text-green-600 transition-colors">Maintenance</button>
            </div>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="font-bold text-lg mb-5 text-green-700">Kontak</h4>
            <div className="text-base text-gray-600 space-y-3 leading-relaxed">
              <p className="hover:text-green-600 transition-colors">+62 878-3712-8688</p>
              <p className="hover:text-green-600 transition-colors">difa@ufukhijau.com</p>
              <p className="hover:text-green-600 transition-colors">Jl. Puntodewo No.53, Cemani, Grogol, Sukoharjo, Jawa Tengah 57552</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-base text-gray-600">
          <p>© 2025 Ufuk Hijau Energi. All rights reserved.</p>
          <div className="flex gap-6">
            <button className="hover:text-green-600 transition-colors">Kebijakan Privasi</button>
            <button className="hover:text-green-600 transition-colors">Syarat & Ketentuan</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
