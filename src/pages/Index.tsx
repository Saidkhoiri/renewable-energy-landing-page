import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Wind, Zap, TrendingUp, Users, Globe, MapPin, Phone, Mail, Send, Star, CheckCircle, MessageSquare, Briefcase, Wrench, ShieldCheck, ArrowRight, X, Leaf, Lightbulb, Shield, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import { PageTransition, containerVariants, itemVariants, slideInVariants, scaleVariants } from "@/components/PageTransition";
import heroImage from "@/assets/homepanel.jpg";
import aboutImage from "@/assets/pict6.jpg";

// Import gambar untuk masing-masing layanan
// Ganti dengan path gambar yang sesuai
import serviceResidentialImage from "@/assets/pltshome2.jpg"; // Gambar rumah dengan panel surya
import serviceCommercialImage from "@/assets/komersil.jpg"; // Gambar gedung/pabrik komersial
import serviceConsultationImage from "@/assets/consult.png"; // Gambar konsultasi/meeting

// Import gambar untuk section Keuntungan PLTS
import advantagePersonImage from "@/assets/keuntungan.png"; // Gambar untuk "Mengapa Memilih Panel Surya?"
import advantageCTAImage from "@/assets/cta.png"; // Gambar untuk "Siap Beralih Ke Energi Surya?"

// Import gambar untuk portfolio
import portfolio1 from "@/assets/1.jpeg";
import portfolio2 from "@/assets/2.jpeg";
import portfolio3 from "@/assets/3.jpeg";
import portfolio4 from "@/assets/4.jpg";
import portfolio5 from "@/assets/5.jpeg";
import portfolio6 from "@/assets/6.jpeg";

// Import gambar untuk contact
import contactImage from "@/assets/contact.png";

const services = [
  {
    icon: Sun,
    title: "Instalasi Rumah",
    description: "Solusi PLTS untuk rumah tinggal dengan kapasitas 2-10 kWp. Hemat biaya listrik bulanan hingga 70%.",
    image: serviceResidentialImage,
    features: [
      "Survey lokasi gratis",
      "Desain sistem custom",
      "Instalasi profesional",
      "Monitoring aplikasi"
    ],
    detailTitle: "Instalasi Panel Surya untuk Rumah Tinggal",
    detailDescription: "Solusi hemat energi untuk rumah Anda dengan sistem PLTS berkualitas tinggi. Kami menyediakan instalasi panel surya yang disesuaikan dengan kebutuhan listrik rumah tangga Anda.",
    detailFeatures: [
      {
        title: "Survey & Konsultasi Gratis",
        desc: "Tim ahli kami akan melakukan survey lokasi dan memberikan konsultasi gratis untuk menentukan sistem yang tepat"
      },
      {
        title: "Desain Custom",
        desc: "Sistem dirancang khusus sesuai dengan kebutuhan daya dan kondisi atap rumah Anda"
      },
      {
        title: "Instalasi Profesional",
        desc: "Dikerjakan oleh teknisi bersertifikat dengan standar keselamatan tinggi"
      },
      {
        title: "Monitoring Real-time",
        desc: "Pantau produksi energi dan penghematan melalui aplikasi mobile"
      },
      {
        title: "Garansi Lengkap",
        desc: "Garansi panel 25 tahun, inverter 10 tahun, dan instalasi 5 tahun"
      }
    ],
    benefits: "Hemat biaya listrik hingga 70%, ramah lingkungan, meningkatkan nilai properti, dan investasi jangka panjang yang menguntungkan."
  },
  {
    icon: Wind,
    title: "Instalasi Komersial",
    description: "PLTS skala besar untuk gedung, pabrik, dan bisnis dengan kapasitas hingga 100+ kWp.",
    image: serviceCommercialImage,
    features: [
      "Analisis ROI detail",
      "Sistem on-grid/off-grid",
      "Maintenance berkala",
      "Garansi performa"
    ],
    detailTitle: "Instalasi Panel Surya untuk Komersial & Industri",
    detailDescription: "Solusi energi terbarukan untuk bisnis Anda. Kurangi biaya operasional dan tingkatkan profitabilitas dengan sistem PLTS komersial yang efisien.",
    detailFeatures: [
      {
        title: "Analisis ROI Komprehensif",
        desc: "Perhitungan detail return of investment dan payback period untuk keputusan bisnis yang tepat"
      },
      {
        title: "Sistem Fleksibel",
        desc: "Pilihan on-grid, off-grid, atau hybrid sesuai kebutuhan operasional bisnis"
      },
      {
        title: "Kapasitas Besar",
        desc: "Mampu menangani instalasi hingga ratusan kWp untuk gedung dan pabrik"
      },
      {
        title: "Maintenance Terjadwal",
        desc: "Program perawatan berkala untuk memastikan performa optimal sistem"
      },
      {
        title: "Garansi Performa",
        desc: "Jaminan output energi sesuai spesifikasi dengan kompensasi jika tidak tercapai"
      }
    ],
    benefits: "Pengurangan biaya operasional signifikan, tax incentive, meningkatkan citra perusahaan ramah lingkungan, dan energi mandiri."
  },
  {
    icon: Zap,
    title: "Konsultasi & Studi Kelayakan",
    description: "Layanan konsultasi lengkap untuk menentukan sistem PLTS yang tepat untuk kebutuhan Anda.",
    image: serviceConsultationImage,
    features: [
      "Analisis kebutuhan energi",
      "Perhitungan biaya & ROI",
      "Rekomendasi sistem",
      "Perizinan & legalitas"
    ],
    detailTitle: "Konsultasi & Studi Kelayakan PLTS",
    detailDescription: "Dapatkan analisis mendalam dan rekomendasi sistem PLTS yang paling sesuai dengan kebutuhan dan budget Anda.",
    detailFeatures: [
      {
        title: "Analisis Konsumsi Energi",
        desc: "Evaluasi pola penggunaan listrik untuk menentukan kapasitas sistem yang optimal"
      },
      {
        title: "Studi Kelayakan Teknis",
        desc: "Analisis kondisi lokasi, orientasi atap, dan potensi produksi energi"
      },
      {
        title: "Perhitungan Finansial",
        desc: "Proyeksi biaya investasi, penghematan, ROI, dan payback period"
      },
      {
        title: "Rekomendasi Sistem",
        desc: "Saran komponen dan konfigurasi sistem terbaik sesuai kebutuhan"
      },
      {
        title: "Bantuan Perizinan",
        desc: "Pendampingan proses perizinan dan legalitas instalasi PLTS"
      }
    ],
    benefits: "Keputusan investasi yang tepat, sistem yang optimal, proses instalasi lancar, dan maksimalkan penghematan energi."
  },
];

const contactInfo = [
  { icon: MapPin, label: "Alamat", value: "Jl. Energi Hijau No. 42, Jakarta Selatan" },
  { icon: Phone, label: "Telepon", value: "+62 878-3712-8688" },
  { icon: Mail, label: "Email", value: "info@ufukhijau.id" },
];

const portfolioItems = [
  { 
    title: "Rumah Tinggal Bapak Surya", 
    location: "Laweyan, Solo", 
    capacity: "5 kWp", 
    description: "Instalasi panel surya untuk rumah 2 lantai dengan 16 panel.",
    image: portfolio1 
  },
  { 
    title: "Perumahan Modern Residence", 
    location: "Banjarsari, Solo", 
    capacity: "7 kWp", 
    description: "PLTS untuk rumah modern dengan sistem monitoring real-time.",
    image: portfolio2 
  },
  { 
    title: "Gedung Perkantoran", 
    location: "Jebres, Solo", 
    capacity: "50 kWp", 
    description: "Instalasi skala komersial untuk gedung kantor 5 lantai.",
    image: portfolio3 
  },
  { 
    title: "Pabrik Manufaktur", 
    location: "Sukoharjo", 
    capacity: "100 kWp", 
    description: "PLTS on-grid untuk pabrik dengan ROI 5 tahun.",
    image: portfolio4 
  },
  { 
    title: "Villa Wisata", 
    location: "Karanganyar", 
    capacity: "10 kWp", 
    description: "Sistem hybrid on/off-grid untuk villa di area pegunungan.",
    image: portfolio5 
  },
  { 
    title: "Rumah Tinggal Ibu Dewi", 
    location: "Serengan, Solo", 
    capacity: "3 kWp", 
    description: "Instalasi ekonomis untuk kebutuhan rumah tangga.",
    image: portfolio6 
  },
];

const testimonials = [
  {
    name: "Bapak Surya Wijaya",
    role: "Pemilik Rumah",
    location: "Laweyan, Solo",
    content: "Sangat puas dengan hasil instalasi PLTS dari Ufuk Hijau Energi! Tagihan listrik saya turun dari 2 juta menjadi hanya 600 ribu per bulan. Tim teknisi sangat profesional dan responsif. Highly recommended!",
    rating: 5,
    initials: "SW"
  },
  {
    name: "Ibu Dewi Kartika",
    role: "Pengusaha",
    location: "Banjarsari, Solo",
    content: "Investasi terbaik untuk bisnis saya! Dalam 5 tahun sudah balik modal, dan sekarang hampir tidak bayar listrik lagi. Prosesnya cepat, hanya 4 hari sudah selesai. Terima kasih Ufuk Hijau Energi!",
    rating: 5,
    initials: "DK"
  },
  {
    name: "Bapak Ahmad Fauzi",
    role: "Direktur Perusahaan",
    location: "Banjarsari, Solo",
    content: "Kami memasang PLTS 50 kWp untuk gedung kantor. Hasilnya luar biasa! Hemat biaya operasional hingga 65%. Tim Ufuk Hijau sangat kompeten dalam studi kelayakan dan eksekusi proyek. Pelayanan after-sales juga excellent.",
    rating: 5,
    initials: "AF"
  },
];

const benefits = [
  {
    icon: CheckCircle,
    title: "Berpengalaman & Profesional",
    description: "Ditangani oleh tim berpengalaman yang telah mengerjakan berbagai proyek PLTS rumah dan bisnis.",
  },
  {
    icon: MessageSquare,
    title: "Konsultasi Gratis",
    description: "Survey lokasi, analisis kebutuhan daya, dan estimasi biaya tanpa dipungut biaya.",
  },
  {
    icon: Briefcase,
    title: "Komponen Berkualitas",
    description: "Menggunakan panel surya dan inverter bersertifikat dengan performa tinggi dan tahan lama.",
  },
  {
    icon: Wrench,
    title: "Instalasi Aman & Rapi",
    description: "Pengerjaan sesuai standar keselamatan, rapi, dan tidak merusak estetika bangunan.",
  },
  {
    icon: ShieldCheck,
    title: "Garansi & Layanan Purna Jual",
    description: "Dilengkapi garansi sistem serta dukungan after sales yang responsif.",
  },
];

const advantages = [
  {
    icon: Zap,
    title: "Hemat Biaya Listrik",
    description: "Kurangi tagihan listrik bulanan hingga 70% dengan energi surya gratis dari matahari.",
    detailTitle: "Hemat Biaya Listrik Hingga 70%",
    detailDescription: "Panel surya mengubah sinar matahari menjadi listrik gratis untuk rumah atau bisnis Anda. Dengan sistem PLTS, Anda dapat mengurangi ketergantungan pada PLN dan menghemat biaya listrik secara signifikan.",
    detailPoints: [
      "Pengurangan tagihan listrik bulanan hingga 70%",
      "ROI (Return on Investment) dalam 4-6 tahun",
      "Penghematan lebih dari 25 tahun masa pakai panel",
      "Lindungi dari kenaikan tarif listrik di masa depan",
      "Monitoring real-time untuk optimasi penggunaan energi"
    ],
    calculation: "Contoh: Tagihan listrik Rp 2.000.000/bulan dapat berkurang menjadi Rp 600.000/bulan. Penghematan Rp 1.400.000/bulan atau Rp 16.800.000/tahun!"
  },
  {
    icon: Leaf,
    title: "Ramah Lingkungan",
    description: "Berkontribusi mengurangi emisi karbon dan menjaga kelestarian lingkungan untuk generasi mendatang.",
    detailTitle: "Ramah Lingkungan & Berkelanjutan",
    detailDescription: "Energi surya adalah sumber energi bersih dan terbarukan yang tidak menghasilkan emisi gas rumah kaca. Dengan beralih ke PLTS, Anda turut berkontribusi dalam menjaga kelestarian lingkungan.",
    detailPoints: [
      "Nol emisi karbon selama operasional",
      "Mengurangi jejak karbon hingga 80%",
      "Tidak menghasilkan polusi udara atau suara",
      "Sumber energi terbarukan yang tidak akan habis",
      "Mendukung target net zero emission Indonesia 2060"
    ],
    calculation: "Sistem PLTS 5 kWp dapat mengurangi emisi CO2 setara dengan menanam 150 pohon per tahun!"
  },
  {
    icon: TrendingUp,
    title: "Investasi Menguntungkan",
    description: "Nilai investasi yang terus meningkat dengan payback period yang jelas dan menguntungkan.",
    detailTitle: "Investasi Jangka Panjang yang Menguntungkan",
    detailDescription: "PLTS bukan hanya penghematan, tapi investasi cerdas dengan return yang jelas. Sistem akan membayar dirinya sendiri dalam beberapa tahun dan terus menghasilkan keuntungan.",
    detailPoints: [
      "Payback period 4-6 tahun",
      "Profit margin tinggi setelah payback period",
      "Umur ekonomis panel 25-30 tahun",
      "Nilai jual kembali properti meningkat 3-4%",
      "Insentif pajak dan subsidi pemerintah"
    ],
    calculation: "Investasi Rp 100 juta dapat menghasilkan penghematan total Rp 400 juta dalam 25 tahun!"
  },
  {
    icon: Shield,
    title: "Perlindungan Harga",
    description: "Terlindungi dari kenaikan tarif listrik dan inflasi energi di masa depan.",
    detailTitle: "Perlindungan dari Kenaikan Tarif Listrik",
    detailDescription: "Tarif listrik cenderung naik setiap tahun. Dengan PLTS, Anda mengunci biaya energi dan terlindungi dari kenaikan tarif di masa depan.",
    detailPoints: [
      "Biaya energi tetap dan terprediksi",
      "Tidak terpengaruh kenaikan TDL (Tarif Dasar Listrik)",
      "Lindungi cash flow bisnis dari volatilitas harga energi",
      "Stabilitas biaya operasional jangka panjang",
      "Hedge terhadap inflasi energi"
    ],
    calculation: "Dengan asumsi kenaikan tarif listrik 5% per tahun, penghematan Anda akan semakin besar setiap tahunnya!"
  },
  {
    icon: Lightbulb,
    title: "Kemandirian Energi",
    description: "Mandiri dalam memenuhi kebutuhan listrik tanpa bergantung sepenuhnya pada PLN.",
    detailTitle: "Kemandirian & Ketahanan Energi",
    detailDescription: "Miliki kontrol penuh atas sumber energi Anda. Sistem PLTS memberikan kemandirian energi dan mengurangi risiko pemadaman listrik.",
    detailPoints: [
      "Produksi listrik sendiri dari sumber terbarukan",
      "Mengurangi ketergantungan pada grid PLN",
      "Backup power dengan sistem battery storage",
      "Kontinuitas operasional bisnis terjaga",
      "Fleksibilitas ekspansi kapasitas sesuai kebutuhan"
    ],
    calculation: "Sistem hybrid dengan battery dapat menyediakan listrik 24/7 bahkan saat pemadaman!"
  },
  {
    icon: Award,
    title: "Nilai Properti Meningkat",
    description: "Properti dengan PLTS memiliki nilai jual lebih tinggi dan lebih diminati pembeli.",
    detailTitle: "Meningkatkan Nilai Properti",
    detailDescription: "Properti dengan instalasi PLTS memiliki nilai jual lebih tinggi dan lebih cepat terjual. Ini adalah investasi yang meningkatkan aset Anda.",
    detailPoints: [
      "Peningkatan nilai properti 3-4%",
      "Daya tarik lebih tinggi bagi pembeli/penyewa",
      "Sertifikasi green building untuk komersial",
      "Diferensiasi properti di pasar",
      "Biaya operasional rendah menarik tenant"
    ],
    calculation: "Properti senilai Rp 2 miliar dapat meningkat nilainya hingga Rp 80 juta dengan instalasi PLTS!"
  },
];

const Index = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [selectedAdvantage, setSelectedAdvantage] = useState<number | null>(null);

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('animate-on-scroll');
            entry.target.classList.add('animate-slide-in-right');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    // Observe all elements with animate-on-scroll class
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Pesan Terkirim!",
      description: "Terima kasih, kami akan segera menghubungi Anda.",
    });
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  const scrollToContact = () => {
    document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsApp = (serviceName?: string) => {
    const phoneNumber = "6287837128688";
    const message = serviceName 
      ? encodeURIComponent(`Halo, saya tertarik dengan layanan ${serviceName} dari Ufuk Hijau Energi. Bisa minta informasi lebih lanjut?`)
      : encodeURIComponent("Halo, saya tertarik dengan layanan Ufuk Hijau Energi. Bisa minta informasi lebih lanjut?");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <Layout>
      <PageTransition>
      {/* Hero */}
      <section id="beranda" className="relative min-h-[600px] flex items-center overflow-hidden bg-gradient-to-br from-gray-50 to-white">
        {/* Decorative shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500 opacity-20 rounded-full blur-3xl"></div>
          <div className="absolute top-20 right-40 w-64 h-64 bg-yellow-400 opacity-20 rounded-full blur-3xl"></div>
        </div>
        
        {/* Hexagon pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hexagons" x="0" y="0" width="100" height="87" patternUnits="userSpaceOnUse">
                <path d="M25 0L50 14.43V43.3L25 57.74L0 43.3V14.43L25 0z" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hexagons)" />
          </svg>
        </div>

        <div className="container relative z-10 mx-auto px-4 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={slideInVariants.left}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2 text-green-700 font-medium mb-6">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"/>
                </svg>
                <span className="text-sm">Energi Bersih untuk Masa Depan</span>
              </div>
              
              <h1 className="font-bold leading-tight mb-6">
                <span className="block text-4xl lg:text-5xl xl:text-6xl text-green-700">
                  SOLUSI ENERGI SURYA
                </span>
                <span className="block text-4xl lg:text-5xl xl:text-6xl text-yellow-500 mt-2">
                  UNTUK MASA DEPAN
                </span>
              </h1>
              
              <p className="text-gray-600 text-base lg:text-lg mb-8 max-w-xl leading-relaxed">
                Solusi instalasi panel surya terpercaya di Solo. Wujudkan rumah dan bisnis yang hemat energi dengan teknologi ramah lingkungan.
              </p>
              
              <Button 
                size="lg" 
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-base rounded-full shadow-lg hover:shadow-xl transition-all"
                onClick={scrollToContact}
              >
                Konsultasi Gratis →
              </Button>
            </motion.div>

            {/* Right image */}
            <motion.div
              className="relative"
              initial="hidden"
              animate="visible"
              variants={slideInVariants.right}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={heroImage}
                  alt="Modern house with solar panels"
                  className="w-full h-[500px] object-cover"
                />
                {/* Hexagon overlay on image */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent"></div>
                <svg className="absolute top-0 right-0 w-32 h-32 text-white opacity-20" viewBox="0 0 100 100">
                  <path d="M50 0L93.3 25V75L50 100L6.7 75V25L50 0z" fill="currentColor"/>
                </svg>
                <svg className="absolute bottom-10 left-10 w-24 h-24 text-yellow-400 opacity-30" viewBox="0 0 100 100">
                  <path d="M50 0L93.3 25V75L50 100L6.7 75V25L50 0z" fill="currentColor"/>
                </svg>
              </div>
              
              {/* Floating green circle */}
              <motion.div
                className="absolute -bottom-6 right-1/4 w-16 h-16 bg-green-500 rounded-full shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services / Layanan */}
      <section id="layanan" className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-bold mb-4 tracking-widest">
              LAYANAN KAMI
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-green-700 mb-4 tracking-wide">
              Solusi PLTS untuk Setiap Kebutuhan
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-loose tracking-wide">
              Kami menyediakan berbagai layanan instalasi panel surya yang disesuaikan dengan kebutuhan rumah dan bisnis Anda
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {services.map((service, i) => (
              <motion.div
                key={i}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={itemVariants}
                transition={{ delay: i * 0.1, type: "spring" as const, stiffness: 100, damping: 12 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Button */}
                  <button
                    onClick={() => setSelectedService(i)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 border-2 border-green-600 text-green-600 rounded-full font-semibold hover:bg-green-600 hover:text-white transition-all duration-300 group"
                  >
                    Learn More
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <p className="text-gray-600 text-lg mb-6">
              Tidak yakin layanan mana yang tepat untuk Anda?
            </p>
            <button
              onClick={() => handleWhatsApp()}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white border-2 border-green-600 text-green-600 rounded-full font-bold text-lg hover:bg-green-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Hubungi Kami untuk Konsultasi Gratis
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Detail Service */}
        {selectedService !== null && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedService(null)}>
            <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              {/* Header */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={services[selectedService].image}
                  alt={services[selectedService].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
                <div className="absolute bottom-6 left-6 right-6">
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    {services[selectedService].detailTitle}
                  </h2>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {services[selectedService].detailDescription}
                </p>

                {/* Detail Features */}
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Fitur & Keunggulan</h3>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {services[selectedService].detailFeatures.map((feature, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">{feature.title}</h4>
                        <p className="text-gray-600 text-sm">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Benefits */}
                <div className="bg-green-50 rounded-2xl p-6 mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Manfaat untuk Anda</h3>
                  <p className="text-gray-700 leading-relaxed">{services[selectedService].benefits}</p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => handleWhatsApp(services[selectedService].title)}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-green-600 text-white rounded-full font-bold hover:bg-green-700 transition-colors shadow-lg"
                  >
                    Konsultasi Gratis via WhatsApp
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      scrollToContact();
                    }}
                    className="flex-1 px-6 py-4 border-2 border-green-600 text-green-600 rounded-full font-bold hover:bg-green-50 transition-colors"
                  >
                    Hubungi Kami
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* About Section / Tentang Kami */}
      <section id="tentang" className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left image */}
            <motion.div
              className="relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideInVariants.left}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={aboutImage}
                  alt="Team Ufuk Hijau Energi"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              
              {/* Stats badge */}
              <div className="absolute -bottom-6 -right-6 bg-green-100 rounded-2xl p-8 shadow-xl">
                <div className="text-center">
                  <div className="text-5xl font-bold text-green-700">10+</div>
                  <div className="text-sm text-gray-600 mt-2">Tahun Pengalaman</div>
                </div>
              </div>
            </motion.div>

            {/* Right content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideInVariants.right}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-6 tracking-widest">
                TENTANG KAMI
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight tracking-wide">
                Partner Terpercaya untuk Energi Terbarukan di Solo
              </h2>
              
              <p className="text-gray-600 text-base lg:text-lg mb-6 leading-loose tracking-wide">
                Ufuk Hijau Energi adalah perusahaan jasa instalasi PLTS yang telah melayani ratusan rumah dan bisnis di Solo sejak 2018. Kami berkomitmen memberikan solusi energi terbarukan yang berkualitas dengan harga terjangkau. Dengan teknologi panel surya terkini dan tim ahli berpengalaman, kami membantu Anda menghemat biaya listrik hingga 70% sambil berkontribusi untuk lingkungan yang lebih hijau.
              </p>
              
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full"
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Projek Kami
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits / Manfaat */}
      <section className="relative bg-white py-20 overflow-hidden">
        {/* Curved top background */}
        <div className="absolute top-0 left-0 right-0 h-full bg-gradient-to-br from-green-50 via-green-50/50 to-white" style={{ clipPath: 'ellipse(150% 100% at 50% 0%)' }}></div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left side - Image with circular frame */}
            <motion.div
              className="relative flex flex-col items-center lg:items-start"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideInVariants.left}
              transition={{ duration: 0.6 }}
            >
              {/* Circular image container with green background */}
              <div className="relative w-[450px] h-[450px] max-w-full">
                {/* Green circular background */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-green-500 rounded-full transform scale-95"></div>
                
                {/* White circular frame */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[380px] h-[380px] rounded-full bg-white p-2 shadow-lg">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={heroImage}
                        alt="Solar panel installation on modern house"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats card */}
              <motion.div
                className="mt-6 bg-white rounded-3xl shadow-lg p-8 w-full max-w-sm border border-green-100"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleVariants}
                transition={{ delay: 0.3, type: "spring" as const, stiffness: 100, damping: 15 }}
              >
                <div className="grid grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-green-600 mb-2">100+</div>
                    <div className="text-sm text-gray-600 font-medium">Proyek Terselesaikan</div>
                  </div>
                  <div className="text-center border-l-2 border-green-200">
                    <div className="text-5xl font-bold text-green-600 mb-2">116K</div>
                    <div className="text-sm text-gray-600 font-medium">Panel Terpasang</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right side - Benefits list */}
            <div className="space-y-8 lg:pt-8">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  className="group"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={slideInVariants.right}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ x: 10, transition: { duration: 0.3 } }}
                >
                  <div className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200">
                    {/* Icon circle with gradient */}
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-110">
                      <benefit.icon className="w-8 h-8 text-green-600" strokeWidth={2.5} />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 pt-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-base">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-bold mb-4 tracking-widest">
              PORTOFOLIO KAMI
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-green-700 mb-4 tracking-wide">
              Proyek Instalasi PLTS Terkini
            </h2>
            <p className="text-gray-500 text-lg max-w-3xl mx-auto leading-loose tracking-wide">
              Lebih dari 100+ instalasi sukses di Solo dan sekitarnya dengan kepuasan pelanggan 100%
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {portfolioItems.map((item, i) => (
              <motion.div
                key={i}
                className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={scaleVariants}
                transition={{ delay: i * 0.1, type: "spring" as const, stiffness: 100, damping: 15 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Capacity badge */}
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                    <Zap className="w-4 h-4" />
                    {item.capacity}
                  </div>
                  {/* Location badge */}
                  <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {item.location}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-green-700 font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <p className="text-gray-500 text-lg mb-6">
              Ingin melihat hasil instalasi kami secara langsung?
            </p>
            <button
              onClick={() => handleWhatsApp()}
              className="px-8 py-4 bg-white text-green-600 rounded-full font-bold hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl border-2 border-green-600"
            >
              Jadwalkan Kunjungan Survei
            </button>
          </div>
        </div>
      </section>

      {/* Advantages / Keuntungan PLTS */}
      <section id="keuntungan" className="py-20 bg-gradient-to-br from-green-50 to-white relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            {/* Left side - Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideInVariants.left}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-bold mb-4 tracking-widest">
                KEUNTUNGAN PLTS
              </div>
              <h2 className="text-3xl lg:text-5xl font-bold text-green-700 mb-6 leading-tight tracking-wide">
                Mengapa Memilih Panel Surya? Masih ragu beralih ke panel surya?
              </h2>
              <p className="text-gray-600 text-lg leading-loose tracking-wide">
                Beralih ke panel surya bukan hanya tren, tapi solusi nyata untuk kebutuhan energi yang lebih hemat dan berkelanjutan.
              </p>
            </motion.div>

            {/* Right side - Image */}
            <motion.div
              className="relative flex justify-center lg:justify-end"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideInVariants.right}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative w-full max-w-md">
                {/* Green shadow effect behind image - reduced opacity */}
                <div className="absolute inset-0 bg-green-400 rounded-full blur-[80px] opacity-20 transform scale-110 -z-10"></div>
                <div className="absolute inset-0 bg-green-300 rounded-full blur-[60px] opacity-15 transform scale-105 -z-10"></div>
                
                {/* Image with natural fade at bottom */}
                <div className="relative">
                  <img
                    src={advantagePersonImage}
                    alt="Professional thinking about solar panel"
                    className="relative w-full h-auto object-contain"
                    style={{
                      filter: 'drop-shadow(0 20px 40px rgba(34, 197, 94, 0.2))',
                      maskImage: 'linear-gradient(to bottom, black 0%, black 70%, transparent 100%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 70%, transparent 100%)'
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Advantages Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {advantages.map((advantage, i) => (
              <motion.div
                key={i}
                className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-green-200 cursor-pointer"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={itemVariants}
                transition={{ delay: i * 0.1, type: "spring" as const, stiffness: 100, damping: 12 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                onClick={() => setSelectedAdvantage(i)}
              >
                {/* Arrow button */}
                <div className="flex justify-end mb-4">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ArrowRight className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                  <advantage.icon className="w-8 h-8 text-green-600" strokeWidth={2.5} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-green-700 mb-2 group-hover:text-green-600 transition-colors">
                  {advantage.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {advantage.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="relative mt-16">
            <div className="relative">
              <div className="relative bg-gradient-to-r from-green-600 to-green-500 rounded-3xl overflow-hidden">
                <div className="relative grid lg:grid-cols-2 items-center min-h-[280px]">
                  {/* Left content */}
                  <div className="p-8 lg:p-12 relative z-10">
                    <h3 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight text-white">
                      Siap Beralih Ke Energi Surya?
                    </h3>
                    <p className="text-white/90 text-lg mb-8 leading-relaxed">
                      Mulai langkah menuju listrik yang lebih hemat dan ramah lingkungan bersama Ufuk Hijau Energi
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 relative z-30">
                      <button
                        onClick={() => handleWhatsApp()}
                        className="px-8 py-4 bg-white text-green-600 rounded-full font-bold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                      >
                        Minta Penawaran
                        <ArrowRight className="w-5 h-5" />
                      </button>
                      <button
                        className="px-6 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition-all flex items-center justify-center gap-2 border border-white/30"
                      >
                        <Phone className="w-5 h-5" />
                        <span className="hidden sm:inline">Telepon:</span> 087837128488
                      </button>
                    </div>
                  </div>
                  
                  {/* Placeholder for image space */}
                  <div className="hidden lg:block"></div>
                </div>
              </div>
              
              {/* Right image - extends outside the box */}
              <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[380px] h-[380px] translate-x-16 pointer-events-none">
                <img
                  src={advantageCTAImage}
                  alt="Solar panel with technician"
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Modal Detail Advantage */}
        {selectedAdvantage !== null && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedAdvantage(null)}>
            <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              {/* Header */}
              <div className="relative bg-gradient-to-r from-green-600 to-green-500 p-8 text-white">
                <button
                  onClick={() => setSelectedAdvantage(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    {selectedAdvantage !== null && (() => {
                      const Icon = advantages[selectedAdvantage].icon;
                      return <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />;
                    })()}
                  </div>
                  <h2 className="text-3xl font-bold">
                    {advantages[selectedAdvantage].detailTitle}
                  </h2>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {advantages[selectedAdvantage].detailDescription}
                </p>

                {/* Detail Points */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">Keuntungan Detail:</h3>
                <ul className="space-y-3 mb-8">
                  {advantages[selectedAdvantage].detailPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Calculation */}
                <div className="bg-green-50 rounded-2xl p-6 mb-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                    Perhitungan Contoh:
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{advantages[selectedAdvantage].calculation}</p>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => {
                    setSelectedAdvantage(null);
                    handleWhatsApp(advantages[selectedAdvantage].title);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-green-600 text-white rounded-full font-bold hover:bg-green-700 transition-colors shadow-lg"
                >
                  Konsultasi Gratis via WhatsApp
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Testimonials */}
      <section id="testimoni" className="py-20 bg-gradient-to-br from-green-50 to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-bold mb-4 tracking-wide">
              TESTIMONI PELANGGAN
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-green-700 mb-4">
              Apa Kata Mereka?
            </h2>
            <p className="text-gray-500 text-lg max-w-3xl mx-auto">
              Kepuasan pelanggan adalah prioritas kami. Dengarkan pengalaman mereka yang telah beralih ke energi surya.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-100 hover:border-green-200 relative"
                style={{
                  boxShadow: '0 4px 20px rgba(34, 197, 94, 0.1), 0 0 40px rgba(34, 197, 94, 0.05)'
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={itemVariants}
                transition={{ delay: i * 0.15, type: "spring" as const, stiffness: 100, damping: 12 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                {/* Profile section */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center ring-4 ring-green-100">
                    <span className="text-white font-bold text-xl">{testimonial.initials}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-green-700 text-lg">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" />
                      {testimonial.location}
                    </p>
                  </div>
                </div>

                {/* Rating stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial content */}
                <p className="text-gray-600 leading-relaxed text-sm">
                  "{testimonial.content}"
                </p>
              </motion.div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-green-600 mb-2">100+</div>
              <p className="text-gray-600 text-sm">Pelanggan Puas</p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-green-600 mb-2">4.9</div>
              <p className="text-gray-600 text-sm">Rating Google</p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-green-600 mb-2">100%</div>
              <p className="text-gray-600 text-sm">Garansi Kualitas</p>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-green-600 mb-2">24/7</div>
              <p className="text-gray-600 text-sm">Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="py-20 bg-gradient-to-br from-green-50 to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left side - Content */}
            <div>
              <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-bold mb-6 tracking-widest">
                KONTAK KAMI
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-green-700 mb-6 leading-tight tracking-wide">
                Hubungi Kami untuk<br />Wujudkan Energi Hijau!
              </h2>
              <p className="text-gray-500 text-base leading-loose mb-12 tracking-wide">
                Kami siap membantu Anda beralih ke energi surya yang lebih hemat dan berkelanjutan. Jika Anda memiliki pertanyaan, membutuhkan konsultasi, atau ingin memulai instalasi PLTS, tim kami siap mendampingi setiap langkah Anda.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-6 tracking-wide mt-16">Butuh Bantuan atau Konsultasi?</h3>

              {/* Contact Info Cards */}
              <div className="space-y-4 max-w-md">
                <div className="bg-green-500 rounded-3xl p-6 shadow-md hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-white text-lg font-bold">No Telepon:</div>
                      <div className="text-white text-base">+62 878-3712-8688</div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-500 rounded-3xl p-6 shadow-md hover:shadow-lg transition-all min-h-[140px] flex items-center">
                  <div className="flex items-start gap-4 w-full">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-white text-lg font-bold mb-1">Alamat:</div>
                      <div className="text-white text-base leading-relaxed">Jl. Puntodewo No.53, Cemani, Grogol, Sukoharjo, Jawa Tengah 57552</div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-500 rounded-3xl p-6 shadow-md hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-white text-lg font-bold">Email:</div>
                      <div className="text-white text-base">difa@ufukhijau.com</div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-500 rounded-3xl p-6 shadow-md hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-white text-lg font-bold">Jam Operasional:</div>
                      <div className="text-white text-base">Senin - Sabtu: 08.00 - 16.00 WIB</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Image and Form */}
            <div className="space-y-8">
              {/* Contact Image */}
              <div className="relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-md">
                  {/* Green shadow effect behind image */}
                  <div className="absolute inset-0 bg-green-400 rounded-full blur-[80px] opacity-20 transform scale-110 -z-10"></div>
                  <div className="absolute inset-0 bg-green-300 rounded-full blur-[60px] opacity-15 transform scale-105 -z-10"></div>
                  
                  {/* Image with blur edges to hide cuts */}
                  <div className="relative">
                    <img
                      src={contactImage}
                      alt="Contact us"
                      className="relative w-full h-auto object-contain"
                      style={{
                        filter: 'drop-shadow(0 20px 40px rgba(34, 197, 94, 0.2))',
                      }}
                    />
                    {/* White blur overlay at bottom to hide cut edges */}
                    <div 
                      className="absolute left-0 right-0 pointer-events-none"
                      style={{
                        bottom: '-20px',
                        height: '100px',
                        background: 'linear-gradient(to top, rgba(248, 250, 248, 1) 0%, rgba(248, 250, 248, 0.95) 25%, rgba(248, 250, 248, 0.6) 60%, transparent 100%)',
                        filter: 'blur(15px)'
                      }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Kontak Kami
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                        Nama
                      </label>
                      <Input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Isikan nama anda"
                        className="border-gray-300"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                        Telepon
                      </label>
                      <Input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Masukkan telp anda"
                        className="border-gray-300"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                        Email
                      </label>
                      <Input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="example@gmail.com"
                        className="border-gray-300"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                        Layanan
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                      >
                        <option value="">Grid-Tie(On-Grid)</option>
                        <option value="residential">Instalasi Rumah</option>
                        <option value="commercial">Instalasi Komersial</option>
                        <option value="consultation">Konsultasi</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                      Catatan Tambahan
                    </label>
                    <Textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Deskripsikan kebutuhan proyek Anda..."
                      rows={5}
                      className="border-gray-300"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full gap-2 bg-green-500 hover:bg-green-600 text-white py-6 text-xl font-bold rounded-full shadow-lg hover:shadow-xl transition-all tracking-wide">
                    Kirim Permintaan
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="mt-16">
            <div className="w-full h-[450px] rounded-3xl overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.234567890123!2d110.78912345678901!3d-7.567890123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a16d4a7b8c9d0%3A0x1234567890abcdef!2sJl.%20Puntodewo%20No.53%2C%20Cemani%2C%20Kec.%20Grogol%2C%20Kabupaten%20Sukoharjo%2C%20Jawa%20Tengah%2057552!5e0!3m2!1sid!2sid!4v1234567890123!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Ufuk Hijau Energi"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
      </PageTransition>
    </Layout>
  );
};

export default Index;
