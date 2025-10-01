import { GraduationCap, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-pastel-blue via-pastel-purple to-pastel-pink">
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-pastel-green rounded-full opacity-40 animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-pastel-pink rounded-full opacity-40 animate-float-delayed"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-pastel-cream rounded-full opacity-30 animate-float"></div>
        <div className="absolute bottom-40 right-1/3 w-14 h-14 bg-pastel-purple rounded-full opacity-40 animate-float-delayed"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center space-y-6 animate-fade-in-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="w-12 h-12 text-foreground" />
            <Sparkles className="w-8 h-8 text-accent animate-pulse" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Laporan Perencanaan Akademik
          </h1>
          
          <div className="max-w-3xl mx-auto space-y-2">
            <p className="text-2xl md:text-3xl font-semibold text-foreground/90">
              Skripsi: Prediksi Kelulusan Tepat Waktu
            </p>
            <p className="text-xl text-foreground/80">
              Menggunakan Machine Learning LSTM
            </p>
          </div>
          
          <div className="pt-6 space-y-2">
            <p className="text-lg font-medium text-foreground">
              Adinda Salsabila
            </p>
            <p className="text-foreground/70">
              NPM: 2215061035 | Kelas: KSI-C
            </p>
            <p className="text-foreground/70">
              Program Studi PSTI / JTE Universitas Lampung
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
