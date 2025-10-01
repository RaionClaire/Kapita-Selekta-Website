import Hero from "@/components/Hero";
import Section from "@/components/Section";
import { Card } from "@/components/ui/card";
import { 
  FileText, 
  Target, 
  BookOpen, 
  Lightbulb, 
  TrendingUp, 
  Shield, 
  Users, 
  Calendar,
  CheckCircle,
  AlertCircle,
  Code,
  Award
} from "lucide-react";

const Index = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-pastel-cream">
      <Hero />

      {/* Executive Summary */}
      <Section 
        title="Ringkasan Eksekutif" 
        bgColor="bg-pastel-blue/30"
        icon={<FileText className="w-8 h-8" />}
      >
        <p className="leading-relaxed">
          Dokumen ini menyajikan perencanaan bisnis akademik yang terstruktur untuk memastikan keberhasilan pelaksanaan Skripsi. 
          Rencana ini memetakan: pemilihan kekuatan pendatar dunia (Friedman), kompetensi kurikulum PSTI yang dituju, pemetaan ke SWEBOK, 
          usulan judul Skripsi/KP, analisis SWOT (kesiapan diri), lima kekuatan Porter (lingkungan eksternal), hingga strategi pengelolaan 
          pemangku kepentingan dan rencana eksekusi (milestone, KPI, risiko, mitigasi). Output akhirnya: skripsi siap seminar dengan dukungan 
          artefak teknis (ETL, model, API, UI), manajemen mutu, serta etika & privasi data.
        </p>
      </Section>

      {/* World Flattener */}
      <Section 
        title="1. Kekuatan Pendatar Dunia yang Dipilih" 
        bgColor="bg-pastel-green/30"
        icon={<Target className="w-8 h-8" />}
      >
        <div className="space-y-4">
          <p className="text-xl font-semibold text-primary">
            Open Sourcing (Linux, Wikipedia, Blogging, GitHub/OSS)
          </p>
          <p>Pilihan saya: Laravel, React, Python, GitHub — seluruhnya ekosistem OSS.</p>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">Alasan & Dampak:</h3>
          <ul className="space-y-2 list-disc list-inside">
            <li><strong>Akselerasi pengembangan:</strong> memanfaatkan paket/komponen open source (Laravel packages, React libraries, PyData stack) untuk percepat pembuatan ETL, model LSTM, dan dashboard.</li>
            <li><strong>Kolaborasi & transparansi:</strong> GitHub untuk issue, PR, code review; dokumentasi terbuka (tanpa data sensitif).</li>
            <li><strong>Reusability:</strong> arsitektur & kode dapat direplikasi lintas tahun/angkatan sehingga nilai keberlanjutan tinggi.</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-6 mb-3">Implementasi:</h3>
          <ul className="space-y-2 list-disc list-inside">
            <li>Repository publik (kode non-sensitif) + repository privat (konfigurasi).</li>
            <li>README, arsitektur, how to reproduce, dan lisensi (MIT/Apache 2.0) yang sesuai.</li>
          </ul>
        </div>
      </Section>

      {/* Curriculum Competencies */}
      <Section 
        title="2. Kompetensi Kurikulum PSTI yang Ditargetkan" 
        bgColor="bg-pastel-purple/30"
        icon={<BookOpen className="w-8 h-8" />}
      >
        <p className="text-xl font-semibold text-primary mb-4">
          Data Science & AI Terapan pada Sistem Informasi dengan fokus Machine Learning (LSTM)
        </p>
        
        <h3 className="text-2xl font-semibold mt-6 mb-3">Capaian Utama:</h3>
        <ul className="space-y-2 list-disc list-inside">
          <li>Mendesain pipeline data → model LSTM → layanan API → dashboard pengambilan keputusan.</li>
          <li>Melaksanakan evaluasi metrik (AUC, F1, PR-AUC) dan eksperimen komparatif (baseline klasik vs LSTM).</li>
          <li>Mengintegrasikan etika & privasi data dalam riset terapan (anonimisasi, kontrol akses).</li>
        </ul>
      </Section>

      {/* SWEBOK Mapping */}
      <Section 
        title="3. Pemetaan ke Area SWEBOK" 
        bgColor="bg-pastel-pink/30"
        icon={<Code className="w-8 h-8" />}
      >
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { num: "1", title: "Software Requirements", desc: "Elicitation kebutuhan PA/Prodi; definisi use case dashboard early-warning." },
            { num: "2", title: "Software Design", desc: "Arsitektur modular ETL–Model–API–UI; desain data mart/feature store." },
            { num: "3", title: "Software Construction", desc: "Standar kode (Laravel/React/Python), patterns, konvensi Git." },
            { num: "4", title: "Software Testing", desc: "Unit/integration tests; validasi data; evaluasi model & uji kegunaan dashboard." },
            { num: "5", title: "Software Maintenance", desc: "Versioning model, retraining terjadwal, monitoring data drift." },
            { num: "6", title: "Software Configuration Management", desc: "GitHub flow, tagging rilis, CI/CD (build, test, deploy)." },
            { num: "7", title: "Software Engineering Management", desc: "Backlog, estimasi effort, RACI, risiko & mitigasi." },
            { num: "8", title: "Software Quality", desc: "QA checklist, code review, coverage, observability (log/metrics)." },
            { num: "9", title: "Professional Practice & Ethics", desc: "Persetujuan akses data, anonimisasi, audit trail." }
          ].map((item) => (
            <Card key={item.num} className="p-4 bg-card/50 hover:bg-card transition-colors">
              <div className="flex gap-3">
                <span className="text-2xl font-bold text-primary">{item.num}.</span>
                <div>
                  <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                  <p className="text-sm text-foreground/80">{item.desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Thesis Title */}
      <Section 
        title="4. Rencana Judul Skripsi" 
        bgColor="bg-pastel-cream"
        icon={<Award className="w-8 h-8" />}
      >
        <div className="bg-gradient-to-r from-primary/20 to-accent/20 p-6 rounded-2xl">
          <p className="text-2xl font-bold text-center text-foreground">
            "Pengembangan Model Prediksi Kelulusan Tepat Waktu Menggunakan Machine Learning LSTM 
            (Studi Kasus Jurusan Teknik Elektro Universitas Lampung)"
          </p>
        </div>
        <p className="mt-4"><strong>Lingkup:</strong> ETL data akademik (nilai, SKS, IP, riwayat KRS) → feature engineering.</p>
      </Section>

      {/* SWOT Analysis */}
      <Section 
        title="5. Analisis SWOT (Kesiapan Diri)" 
        bgColor="bg-pastel-blue/30"
        icon={<Lightbulb className="w-8 h-8" />}
      >
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 bg-success/20 border-success">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-success" />
              Strengths (S)
            </h3>
            <ul className="space-y-2 text-sm list-disc list-inside">
              <li>Penguasaan Laravel, React, Python; pengalaman membangun sistem IoT & manajemen dalam perusahan yang pernah dijadikan kerja praktik.</li>
              <li>Familiar time-series dan model sekuens (LSTM) serta integrasi API/WS (Sertifikasi Coursera dan Dicoding)</li>
              <li>Akses domain akademik & potensi pengguna (PA/Prodi) untuk validasi lapangan.</li>
            </ul>
          </Card>

          <Card className="p-6 bg-destructive/20 border-destructive">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-destructive" />
              Weaknesses (W)
            </h3>
            <ul className="space-y-2 text-sm list-disc list-inside">
              <li>Kualitas/kelengkapan data akademik tidak seragam; potensi missing/inkonsistensi.</li>
              <li>Sumber daya komputasi terbatas untuk eksperimen hyper-parameter LSTM.</li>
              <li>Tantangan interpretabilitas model & operasionalisasi (hosting, SSL, CORS).</li>
            </ul>
          </Card>

          <Card className="p-6 bg-primary/20 border-primary">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              Opportunities (O)
            </h3>
            <ul className="space-y-2 text-sm list-disc list-inside">
              <li>Kebutuhan nyata kampus pada early-warning KTW dan student success analytics.</li>
              <li>Peluang publikasi EDM (Educational Data Mining) dan replikasi lintas prodi.</li>
              <li>Ekosistem open source (GitHub) untuk mempercepat delivery & kolaborasi.</li>
            </ul>
          </Card>

          <Card className="p-6 bg-accent/20 border-accent">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <Shield className="w-6 h-6 text-accent" />
              Threats (T)
            </h3>
            <ul className="space-y-2 text-sm list-disc list-inside">
              <li>Isu privasi & izin data; perubahan kebijakan institusi.</li>
              <li>Kompetisi/metode substitusi (regresi/logistik, rule-based) yang lebih sederhana.</li>
              <li>Ketergantungan akses data institusi (BAAK/Prodi).</li>
            </ul>
          </Card>
        </div>

        <div className="mt-6 p-4 bg-muted rounded-xl">
          <h3 className="text-xl font-semibold mb-3">Strategi:</h3>
          <ul className="space-y-2 list-disc list-inside">
            <li><strong>SO:</strong> Manfaatkan OSS & jaringan kampus untuk pilot cepat; demo manfaat nyata.</li>
            <li><strong>WO:</strong> Mulai dgn data dummy + baseline; gunakan Colab/Kaggle untuk komputasi; dokumentasi cleaning.</li>
            <li><strong>ST:</strong> Hardening etika & keamanan; kontrak akses data; fallback baseline jika LSTM belum stabil.</li>
            <li><strong>WT:</strong> Iterasi kecil, metrik jelas, dan komunikasi progres ke stakeholder.</li>
          </ul>
        </div>
      </Section>

      {/* Porter's Five Forces */}
      <Section 
        title="6. Analisis Lima Kekuatan Porter" 
        bgColor="bg-pastel-green/30"
        icon={<TrendingUp className="w-8 h-8" />}
      >
        <div className="space-y-4">
          {[
            { title: "Ancaman Pendatang Baru", level: "Rendah–Sedang", desc: "Butuh akses data kampus, pemahaman domain akademik, dan compliance privasi." },
            { title: "Daya Tawar Pemasok", level: "Sedang–Tinggi", desc: "Pemasok data (BAAK/Prodi) & infrastruktur (server kampus/colocation) mengendalikan akses." },
            { title: "Daya Tawar Pembeli/Stakeholder", level: "Tinggi", desc: "Prodi/Dekanat menentukan prioritas & adopsi. Butuh quick win (dashboard yang actionable)." },
            { title: "Ancaman Substitusi", level: "Ada", desc: "Spreadsheet + aturan sederhana, alat komersial analytics, atau dashboard tanpa ML." },
            { title: "Persaingan Industri/Institusional", level: "Sedang", desc: "Beberapa kampus/prodi mengembangkan solusi serupa—diferensiasi pada akurasi, time-to-value, UX, dan governance data." }
          ].map((force, idx) => (
            <Card key={idx} className="p-4 bg-card/50 hover:bg-card transition-colors">
              <div className="flex flex-col md:flex-row md:items-center gap-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-lg">{idx + 1}. {force.title}</h4>
                  <p className="text-sm text-foreground/80 mt-1">{force.desc}</p>
                </div>
                <div className="bg-primary/20 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap">
                  {force.level}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-6 p-4 bg-muted rounded-xl">
          <h3 className="text-xl font-semibold mb-3">Implikasi Strategis:</h3>
          <ul className="space-y-2 list-disc list-inside">
            <li>Amankan MoU akses data sejak awal; rancang MVP dashboard yang cepat dipakai.</li>
            <li>Tawarkan baseline yang kuat + LSTM untuk peningkatan; dokumentasikan manfaat (kasus intervensi dini).</li>
            <li>Tegakkan etika/privasi untuk membangun kepercayaan stakeholder.</li>
          </ul>
        </div>
      </Section>

      {/* Closed Ring Strategy */}
      <Section 
        title="7. Strategi Closed Ring (10 Orang)" 
        bgColor="bg-pastel-purple/30"
        icon={<Users className="w-8 h-8" />}
      >
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-primary/20">
                <th className="border border-border p-3 text-left">No</th>
                <th className="border border-border p-3 text-left">Nama</th>
                <th className="border border-border p-3 text-left">Peran</th>
                <th className="border border-border p-3 text-left">Judul Skripsi</th>
                <th className="border border-border p-3 text-left">Judul KP</th>
              </tr>
            </thead>
            <tbody>
              {[
                { no: 1, nama: "Adinda Salsabila", peran: "Presenter", skripsi: "Prediksi KTW dgn LSTM + Dashboard", kp: "Perancangan Backend Sistem Okediil Service menggunakan Laravel" },
                { no: 2, nama: "Ajeng", peran: "Co-presenter", skripsi: "Rancang Bangun Dashboard KTW", kp: "Perancangan Frontend" },
                { no: 3, nama: "Nursyifa", peran: "Co-presenter", skripsi: "", kp: "menggunakan React JS dan Tailwind" },
                { no: 4, nama: "Ghefira", peran: "Co-presenter", skripsi: "Rancang Bangun Backend KTW dengan Postgres", kp: "Desain Frontend Okediil Service menggunakan React dan Tailwind" },
                { no: 5, nama: "Hanifa", peran: "Audience", skripsi: "Implementasi dan Pengujian Performa Order Service Berbasis Microservice Pada Polinela Mart Mengunakan Kubernetes (MINIKUBE)", kp: "" },
                { no: 6, nama: "Rani", peran: "Audience", skripsi: "Implementasi dan Pengujian Performa Order Service Berbasis Microservice Pada Polinela Mart Menggunakan Lightweight Kubernetes (K3S)", kp: "" },
                { no: 7, nama: "Aura", peran: "Audience", skripsi: "Perancangan Website Agenda Kunjungan Tamu Untuk Optimalisasi Pencatatan Kegiatan di Badan Perencanaan dan Pembangunan Daerah Provinsi Lampung", kp: "" },
                { no: 8, nama: "Nala", peran: "Audience", skripsi: "Implementasi dan Pengujian Performa Order Service Berbasis Microservice Pada Polinela Mart Menggunakan Postman", kp: "" },
                { no: 9, nama: "Agnes", peran: "Audience", skripsi: "Implementasi Chatbot Sebagi Sistem Support Pada Pengembangan Platform E-Learning Teralab", kp: "" },
                { no: 10, nama: "Novia Fitriana H.", peran: "Audience", skripsi: "Rancang Bangun Aplikasi Sistem Informasi Geografis (SIG) Pemetaan Sekolah di Kabupaten Tanggamus Dengan Fitur Ekspor Data Sesuai Format Dapodik", kp: "" },
                { no: 11, nama: "Rey Gavrila N.", peran: "Audience", skripsi: "Perancangan User Interface Website - Lampung Development Story (LDS) Bappeda Prov Lampung dengan Menggunakan Metode User Centered Design (UCD)", kp: "" }
              ].map((member) => (
                <tr key={member.no} className="hover:bg-muted/50 transition-colors">
                  <td className="border border-border p-3">{member.no}</td>
                  <td className="border border-border p-3 font-medium">{member.nama}</td>
                  <td className="border border-border p-3">{member.peran}</td>
                  <td className="border border-border p-3 text-sm">{member.skripsi}</td>
                  <td className="border border-border p-3 text-sm">{member.kp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 p-6 bg-gradient-to-r from-accent/20 to-primary/20 rounded-2xl">
          <h3 className="text-xl font-semibold mb-3">Abstrak Singkat</h3>
          <p className="leading-relaxed">
            Kelulusan Tepat Waktu (KTW) merupakan indikator kinerja program studi. Penelitian ini mengembangkan model LSTM 
            untuk memprediksi risiko keterlambatan kelulusan berdasarkan riwayat akademik mahasiswa (nilai, SKS, IP, KRS). 
            Model diuji terhadap baseline klasik (regresi logistik/pohon keputusan) dengan metrik AUC, F1, dan PR-AUC. 
            Hasil prediksi diintegrasikan ke dashboard early-warning berbasis React untuk mendukung intervensi dini oleh PA/Prodi. 
            Penelitian menekankan etika & privasi data melalui anonimisasi dan kontrol akses.
          </p>
        </div>

        <div className="mt-6 p-4 bg-muted rounded-xl">
          <h3 className="text-xl font-semibold mb-3">Form Kehadiran & Feedback</h3>
          <ul className="space-y-2 list-disc list-inside">
            <li>Nama lengkap, prodi/angkatan, kontak.</li>
            <li>Ketersediaan hadir (tanggal/jam).</li>
            <li>Usulan judul skripsi/KP pribadi.</li>
            <li>Masukan teknis (data, model, metrik) & masukan UX dashboard.</li>
          </ul>
        </div>
      </Section>

      {/* Execution Plan */}
      <Section 
        title="8. Rencana Eksekusi (≤ 6 Bulan)" 
        bgColor="bg-pastel-pink/30"
        icon={<Calendar className="w-8 h-8" />}
      >
        <h3 className="text-2xl font-semibold mb-4">8.1. Milestone & Deliverables</h3>
        <div className="space-y-3">
          {[
            { milestone: "M1", title: "Data & Etik", duration: "2–3 pekan", desc: "MoU akses, anonimisasi, data dictionary, notebook cleaning." },
            { milestone: "M2", title: "Baseline", duration: "2 pekan", desc: "LogReg/DT + metrik (AUC/F1), laporan baseline. Seminar Proposal." }
          ].map((m, idx) => (
            <Card key={idx} className="p-4 bg-card/50 hover:bg-card transition-colors">
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                  {m.milestone}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg">{m.title} <span className="text-sm text-muted-foreground">({m.duration})</span></h4>
                  <p className="text-sm text-foreground/80 mt-1">{m.desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <h3 className="text-2xl font-semibold mt-8 mb-4">8.2. RACI Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-secondary/30">
                <th className="border border-border p-3 text-left">Aktivitas</th>
                <th className="border border-border p-3 text-center">Adinda</th>
                <th className="border border-border p-3 text-center">Rekan</th>
                <th className="border border-border p-3 text-center">Dosen/PA</th>
              </tr>
            </thead>
            <tbody>
              {[
                { activity: "ETL & Data Mart", adinda: "R", rekan: "C", dosen: "A" },
                { activity: "Baseline & LSTM", adinda: "R", rekan: "C", dosen: "A" },
                { activity: "API & Dashboard", adinda: "R", rekan: "C", dosen: "I" },
                { activity: "CI/CD & Observability", adinda: "C", rekan: "R", dosen: "I" },
                { activity: "Etika/Privasi & Izin Data", adinda: "R", rekan: "I", dosen: "A" },
                { activity: "Uji Pengguna & Seminar", adinda: "R", rekan: "C", dosen: "A" }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-muted/50 transition-colors">
                  <td className="border border-border p-3 font-medium">{row.activity}</td>
                  <td className="border border-border p-3 text-center font-bold">{row.adinda}</td>
                  <td className="border border-border p-3 text-center font-bold">{row.rekan}</td>
                  <td className="border border-border p-3 text-center font-bold">{row.dosen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          Keterangan: R=Responsible, A=Accountable, C=Consulted, I=Informed
        </p>

        <h3 className="text-2xl font-semibold mt-8 mb-4">8.3. KPI Keberhasilan</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { kpi: "AUC ≥ 0,80", desc: "F1 kelas berisiko ≥ 0,65" },
            { kpi: "Dashboard diuji", desc: "Minimal 1 PA dan 1 kaprodi/adm" },
            { kpi: "Dokumentasi lengkap", desc: "Repos publik, video demo 5 menit" }
          ].map((item, idx) => (
            <Card key={idx} className="p-4 bg-success/20 text-center">
              <CheckCircle className="w-8 h-8 mx-auto mb-2 text-success" />
              <h4 className="font-bold text-lg">{item.kpi}</h4>
              <p className="text-sm text-foreground/80 mt-1">{item.desc}</p>
            </Card>
          ))}
        </div>

        <h3 className="text-2xl font-semibold mt-8 mb-4">8.4. Risiko & Mitigasi</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-destructive/20">
                <th className="border border-border p-3 text-left">Risiko</th>
                <th className="border border-border p-3 text-left">Dampak</th>
                <th className="border border-border p-3 text-left">Mitigasi</th>
              </tr>
            </thead>
            <tbody>
              {[
                { risk: "Akses data lambat", impact: "Timeline mundur", mitigation: "Mulai dengan data dummy + baseline; paralel urus akses" },
                { risk: "Privasi & etika", impact: "Penolakan adopsi", mitigation: "Anonimisasi, persetujuan tertulis, pembatasan fitur sensitif" },
                { risk: "Komputasi model", impact: "Eksperimen lama", mitigation: "Colab/Kaggle/GPU sewa; simpan artefak model" },
                { risk: "Hosting/ops", impact: "Downtime/CORS", mitigation: "Staging, log & tracing, rencana rollback" },
                { risk: "Resistensi", impact: "Adopsi rendah", mitigation: "Demo berkala, quick win, dokumentasi manfaat" }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-muted/50 transition-colors">
                  <td className="border border-border p-3 font-medium">{row.risk}</td>
                  <td className="border border-border p-3">{row.impact}</td>
                  <td className="border border-border p-3 text-sm">{row.mitigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Technical Methodology */}
      <Section 
        title="9. Metodologi Teknis" 
        bgColor="bg-pastel-blue/30"
        icon={<Code className="w-8 h-8" />}
      >
        <ul className="space-y-3">
          <li><strong>Data:</strong> skema entitas (mahasiswa, KRS, nilai, IPK, SKS, status), data mart feature store.</li>
          <li><strong>Pra-proses:</strong> imputasi missing, normalisasi, windowing time-series.</li>
          <li><strong>Model:</strong> baseline (LogReg/DT) → LSTM/GRU; validasi k-fold antar-angkatan.</li>
          <li><strong>Evaluasi:</strong> AUC, F1 kelas minor, PR-AUC; ablation sederhana.</li>
          <li><strong>Deploy:</strong> servis inference (Laravel API), cache, rate-limit; UI React role-based.</li>
          <li><strong>Audit:</strong> versi model, catatan eksperimen, reproducibility (seed/config).</li>
          <li><strong>Etika:</strong> data de-identifikasi, minimisasi fitur sensitif, log akses.</li>
        </ul>
      </Section>

      {/* Documentation Roadmap */}
      <Section 
        title="10. Roadmap Dokumentasi Akademik" 
        bgColor="bg-pastel-green/30"
        icon={<FileText className="w-8 h-8" />}
      >
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Proposal", items: ["Latar belakang", "Rumusan masalah", "Tujuan & batasan", "Studi pustaka", "Metodologi awal", "Rencana uji"] },
            { title: "Kemajuan", items: ["Hasil ETL", "Baseline", "Desain arsitektur", "Sneak peek dashboard"] },
            { title: "Skripsi", items: ["Implementasi lengkap", "Eksperimen & hasil", "Diskusi", "Kesimpulan & saran", "Lampiran"] },
            { title: "Artefak", items: ["README", "ERD", "Arsitektur", "Panduan instalasi", "Test plan", "Changelog"] }
          ].map((doc, idx) => (
            <Card key={idx} className="p-5 bg-card/50 hover:bg-card transition-colors">
              <h4 className="font-bold text-xl mb-3 text-primary">{doc.title}</h4>
              <ul className="space-y-1 list-disc list-inside text-sm">
                {doc.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* Seminar Plan */}
      <Section 
        title="11. Rencana Seminar & Manajemen Pemangku Kepentingan" 
        bgColor="bg-pastel-purple/30"
        icon={<Calendar className="w-8 h-8" />}
      >
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="p-5 bg-card/50">
            <h4 className="font-bold text-lg mb-3">Detail Seminar</h4>
            <ul className="space-y-2 text-sm">
              <li><strong>Target tanggal:</strong> 1-10 November 2025</li>
              <li><strong>Tempat/Zoom:</strong> Gedung H Teknik Elektro</li>
              <li><strong>Durasi presentasi:</strong> 15–20 menit</li>
              <li><strong>Durasi demo:</strong> 10 menit</li>
              <li><strong>Tanya-jawab:</strong> Setelah demo</li>
            </ul>
          </Card>
          <Card className="p-5 bg-card/50">
            <h4 className="font-bold text-lg mb-3">Materi & Follow-up</h4>
            <ul className="space-y-2 text-sm list-disc list-inside">
              <li>Slide ringkas (problem→metode→hasil→manfaat)</li>
              <li>Demo dashboard interaktif</li>
              <li>Handout satu halaman</li>
              <li>Formulir feedback</li>
              <li>Rencana perbaikan</li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* Conclusion */}
      <Section 
        title="12. Penutup" 
        bgColor="bg-gradient-to-r from-pastel-pink/40 via-pastel-purple/40 to-pastel-blue/40"
        icon={<Award className="w-8 h-8" />}
      >
        <p className="text-lg leading-relaxed text-center">
          Rencana ini mengintegrasikan kebutuhan akademik dan praktik rekayasa perangkat lunak modern. 
          Dengan pendekatan iteratif, pengelolaan risiko, dan fokus pada etika data, proyek diharapkan 
          mencapai keluaran akademik yang kuat sekaligus nilai praktis bagi institusi.
        </p>
      </Section>

      {/* Footer */}
      <footer className="py-8 text-center bg-pastel-cream">
        <p className="text-foreground/70">
          © 2024 Adinda Salsabila | NPM: 2215061035 | Universitas Lampung
        </p>
      </footer>
    </main>
  );
};

export default Index;
