import { Link } from "react-router-dom";
import { Sun, Wind, Zap, TrendingUp, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-energy.jpg";

const stats = [
  { icon: TrendingUp, value: "500+", label: "Proyek Selesai" },
  { icon: Users, value: "10K+", label: "Pelanggan" },
  { icon: Globe, value: "25+", label: "Kota" },
  { icon: Zap, value: "1.2 GW", label: "Kapasitas Terpasang" },
];

const services = [
  {
    icon: Sun,
    title: "Solar Energy",
    description: "Panel surya berkualitas tinggi untuk rumah dan industri dengan efisiensi maksimal.",
  },
  {
    icon: Wind,
    title: "Wind Power",
    description: "Turbin angin modern yang menghasilkan energi bersih dari sumber alam terbarukan.",
  },
  {
    icon: Zap,
    title: "Energy Storage",
    description: "Sistem penyimpanan energi canggih untuk memastikan pasokan listrik yang stabil.",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <img
          src={heroImage}
          alt="Solar panels and wind turbines"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero" />
        <div className="container relative z-10 mx-auto px-4 py-20">
          <div className="max-w-2xl animate-fade-in">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold mb-6">
              🌿 Energi Masa Depan
            </span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Energi Bersih untuk{" "}
              <span className="text-secondary">Dunia Lebih Baik</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl mb-8 max-w-lg">
              Kami menyediakan solusi energi terbarukan yang inovatif, terjangkau, dan ramah lingkungan.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/contact">Mulai Sekarang</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link to="/about">Pelajari Lebih Lanjut</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="text-center animate-count-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="font-heading text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-muted-foreground text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 gradient-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Layanan Kami
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Solusi energi terbarukan terbaik untuk kebutuhan Anda
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-card rounded-lg p-8 shadow-sm border border-border hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-lg bg-accent flex items-center justify-center mb-5">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Siap Beralih ke Energi Bersih?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
            Hubungi kami untuk konsultasi gratis dan mulai perjalanan menuju energi berkelanjutan.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/contact">Hubungi Kami</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
