import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import { PageTransition, containerVariants, itemVariants, slideInVariants } from "@/components/PageTransition";

const contactInfo = [
  { icon: MapPin, label: "Alamat", value: "Jl. Energi Hijau No. 42, Jakarta Selatan" },
  { icon: Phone, label: "Telepon", value: "+62 812 3456 7890" },
  { icon: Mail, label: "Email", value: "info@ecovolt.id" },
];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Pesan Terkirim!",
      description: "Terima kasih, kami akan segera menghubungi Anda.",
    });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Layout>
      <PageTransition>
      <section className="py-20 gradient-section">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold mb-6">
              Hubungi Kami
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Mari Berdiskusi
            </h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Punya pertanyaan atau ingin konsultasi? Kami siap membantu Anda.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Form */}
            <motion.div
              className="bg-card rounded-xl p-8 shadow-sm border border-border"
              initial="hidden"
              animate="visible"
              variants={slideInVariants.left}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="font-heading text-xl font-semibold text-foreground mb-6">
                Kirim Pesan
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Nama
                  </label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nama lengkap Anda"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Email
                  </label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="email@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Pesan
                  </label>
                  <Textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tuliskan pesan Anda..."
                    rows={5}
                    required
                  />
                </div>
                <Button type="submit" className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  Kirim Pesan
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              className="space-y-8"
              initial="hidden"
              animate="visible"
              variants={slideInVariants.right}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div>
                <h2 className="font-heading text-xl font-semibold text-foreground mb-6">
                  Informasi Kontak
                </h2>
                <div className="space-y-6">
                  {contactInfo.map((info, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{info.label}</div>
                        <div className="font-medium text-foreground">{info.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-primary rounded-xl p-8">
                <h3 className="font-heading text-lg font-semibold text-primary-foreground mb-2">
                  Konsultasi Gratis
                </h3>
                <p className="text-primary-foreground/80 text-sm">
                  Dapatkan analisis kebutuhan energi Anda secara gratis. Tim ahli kami siap membantu 
                  merencanakan solusi energi terbarukan terbaik.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      </PageTransition>
    </Layout>
  );
};

export default Contact;
