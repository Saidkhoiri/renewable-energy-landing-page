import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground py-12">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <Link to="/" className="flex items-center gap-2 font-heading text-xl font-bold mb-3">
            <Leaf className="h-5 w-5" />
            EcoVolt
          </Link>
          <p className="text-primary-foreground/70 text-sm max-w-xs">
            Memimpin transisi menuju energi bersih dan berkelanjutan untuk masa depan yang lebih baik.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-3">Navigasi</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <Link to="/" className="hover:text-primary-foreground transition-colors">Home</Link>
            <Link to="/about" className="hover:text-primary-foreground transition-colors">About</Link>
            <Link to="/contact" className="hover:text-primary-foreground transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-3">Kontak</h4>
          <div className="text-sm text-primary-foreground/70 space-y-1">
            <p>info@ecovolt.id</p>
            <p>+62 812 3456 7890</p>
            <p>Jakarta, Indonesia</p>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 pt-6 text-center text-sm text-primary-foreground/50">
        © 2026 EcoVolt. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
