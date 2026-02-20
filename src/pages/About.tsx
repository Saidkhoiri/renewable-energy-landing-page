import { Target, Eye, Heart, Shield } from "lucide-react";
import Layout from "@/components/Layout";
import aboutImage from "@/assets/about-energy.jpg";

const values = [
  { icon: Target, title: "Inovasi", description: "Menggunakan teknologi terdepan untuk solusi energi terbaik." },
  { icon: Eye, title: "Transparansi", description: "Keterbukaan dalam setiap proses dan layanan kami." },
  { icon: Heart, title: "Keberlanjutan", description: "Komitmen pada lingkungan dan generasi masa depan." },
  { icon: Shield, title: "Keandalan", description: "Sistem yang terpercaya dengan garansi jangka panjang." },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="py-20 gradient-section">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold mb-6">
              Tentang Kami
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Mengubah Cara Dunia{" "}
              <span className="text-gradient">Menggunakan Energi</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              EcoVolt didirikan dengan visi untuk mempercepat transisi global menuju energi terbarukan. 
              Sejak 2018, kami telah membantu ribuan rumah tangga dan perusahaan beralih ke energi bersih.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Dengan tim ahli berpengalaman dan teknologi terkini, kami berkomitmen untuk menyediakan 
              solusi energi yang terjangkau, efisien, dan ramah lingkungan.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src={aboutImage}
              alt="Wind turbines in green field"
              className="w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nilai-Nilai Kami
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Prinsip yang memandu setiap langkah dan keputusan kami
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="text-center p-8 rounded-lg border border-border hover:bg-accent/50 transition-colors"
            >
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mx-auto mb-5">
                <v.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-14">
          Perjalanan Kami
        </h2>
        <div className="space-y-8">
          {[
            { year: "2018", event: "EcoVolt didirikan di Jakarta" },
            { year: "2020", event: "Mencapai 100 proyek instalasi solar pertama" },
            { year: "2022", event: "Ekspansi ke 15 kota di seluruh Indonesia" },
            { year: "2024", event: "Meluncurkan layanan energy storage skala besar" },
            { year: "2026", event: "Kapasitas terpasang melampaui 1.2 GW" },
          ].map((item, i) => (
            <div key={i} className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-20 font-heading font-bold text-primary text-lg">
                {item.year}
              </div>
              <div className="flex-1 pb-8 border-l-2 border-primary/30 pl-6 relative">
                <div className="absolute left-[-7px] top-1 w-3 h-3 rounded-full bg-primary" />
                <p className="text-foreground">{item.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
