export interface EducationItem {
  id: string;
  institution: string;
  major: string;
  period: string;
  achievementLabel: string;
  achievementValue: string;
  description: string;
  logoPath: string;
  photos: {
    path: string;
    caption: string;
  }[];
}

export interface TechnicalSkill {
  name: string;
  category: "Web" | "Data" | "Tools" | "Mobile & Desain";
  logoPath: string;
  level: string;
  description: string;
  usage: string;
}

export interface SoftSkillItem {
  name: string;
  description: string;
  example: string;
}

export interface InternshipItem {
  id: string;
  company: string;
  role: string;
  period: string;
  note?: string;
  highlights: string[];
  photos: {
    path: string;
    caption: string;
  }[];
}

export interface OrganizationItem {
  id: string;
  division: string;
  role: string;
  period: string;
  organization: string;
  highlights: string[];
  photos: {
    path: string;
    caption: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Web Development" | "Data & Visualisasi";
  year: string;
  summary: string;
  details: string[];
  techStack: string[];
  imagePath: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: "Magang" | "Pelatihan" | "Organisasi & Panitia" | "Seminar";
  date: string;
  imagePath: string;
}

export interface SocialMediaItem {
  id: "instagram" | "tiktok" | "facebook";
  platform: string;
  handle: string;
  displayName: string;
  tagline: string;
  url: string;
  ctaLabel: string;
  screenshotPath: string;
}

export const PROFILE = {
  name: "Lovita Raehani Putri",
  shortName: "Lovita R. Putri",
  badge: "Fresh Graduate • D3 Manajemen Informatika",
  headline: "Junior Web Developer.",
  summary:
    "Fresh Graduate D3 Manajemen Informatika, Universitas Riau, dengan IPK 3,75/4,00. Memiliki pengetahuan dan keterampilan dalam membuat website, pengolahan data, basis data, serta teknologi informasi. Memahami dasar pengembangan dan pemeliharaan website serta terampil menggunakan Microsoft Office. Teliti, bertanggung jawab, mampu bekerja sama dalam tim, dan memiliki kemauan tinggi untuk terus belajar serta berkembang.",
  gpa: "3,75 / 4,00",
  university: "Universitas Riau",
  location: "Pekanbaru, Riau",
  email: "lovitaa18@gmail.com",
  linkedin: "Lovita Raehani Putri",
  linkedinUrl: "https://www.linkedin.com/in/",
  instagram: "lovitaa_1805",
  instagramUrl: "https://instagram.com/lovitaa_1805",
  phone: "085262565503",
  whatsappUrl: "https://wa.me/6285262565503",
  cvPath: "/cv/CV-Lovita-Raehani-Putri.pdf",
  heroImage: "/images/profile/hero-wisuda.jpg",
  aboutImage: "/images/profile/tentang-saya.jpg",
};

export const EDUCATIONS: EducationItem[] = [
  {
    id: "unri",
    institution: "Universitas Riau",
    major: "D3 Manajemen Informatika",
    period: "Agustus 2023 – April 2026",
    achievementLabel: "IPK",
    achievementValue: "3,75 / 4,00",
    description:
      "Berfokus pada pengembangan aplikasi web, manajemen basis data, pengolahan data, serta aktif dalam himpunan mahasiswa jurusan Ilmu Komputer.",
    logoPath: "/images/education/logo-unri.png",
    photos: [
      {
        path: "/images/education/unri-1.jpeg",
        caption: "Kebersamaan mahasiswa Manajemen Informatika di Gedung Kuliah FMIPA Universitas Riau",
      },
      {
        path: "/images/education/unri-2.jpg",
        caption: "Dokumentasi kegiatan perkuliahan dan rekan jurusan",
      },
    ],
  },
  {
    id: "smk",
    institution: "SMKS Alwashliyah 2 Perdagangan",
    major: "Rekayasa Perangkat Lunak (RPL)",
    period: "Juli 2020 – Mei 2023",
    achievementLabel: "Nilai Akhir",
    achievementValue: "90,14",
    description:
      "Mendalami dasar pemrograman, perancangan perangkat lunak, basis data, serta menyelesaikan praktik kerja lapangan di instansi BUMN.",
    logoPath: "/images/education/logo-smk.png",
    photos: [
      {
        path: "/images/education/smk-1.jpeg",
        caption: "Foto bersama kelas Rekayasa Perangkat Lunak SMKS Alwashliyah 2 Perdagangan",
      },
      {
        path: "/images/education/smk-2.jpeg",
        caption: "Kegiatan belajar mengajar di kelas bersama wali kelas dan teman sejawat",
      },
    ],
  },
];

export const TECHNICAL_SKILLS: TechnicalSkill[] = [
  {
    name: "HTML5",
    category: "Web",
    logoPath: "/images/skills/html5.svg",
    level: "Struktur & Semantik Web",
    description:
      "Menyusun struktur halaman web yang rapi, semantik, dan mudah diakses menggunakan elemen HTML5 standar.",
    usage: "Pembuatan form, struktur layout halaman login, serta halaman profil pada aplikasi web.",
  },
  {
    name: "CSS3",
    category: "Web",
    logoPath: "/images/skills/css3.svg",
    level: "Layout & Styling Responsif",
    description:
      "Mengatur tata letak, tipografi, warna, dan responsivitas tampilan web agar nyaman dilihat di desktop maupun mobile.",
    usage: "Penataan antarmuka aplikasi Inventaris Barang, SIPAB PT. SAR, dan website company profile.",
  },
  {
    name: "PHP",
    category: "Web",
    logoPath: "/images/skills/php.svg",
    level: "Backend Web Dinamis",
    description:
      "Membangun logika sisi server, pemrosesan form, autentikasi pengguna, serta koneksi ke database MySQL.",
    usage: "Pengembangan sistem informasi berbasis web selama perkuliahan dan proyek magang.",
  },
  {
    name: "Laravel",
    category: "Web",
    logoPath: "/images/skills/laravel.svg",
    level: "Framework Sistem Informasi",
    description:
      "Framework PHP utama untuk membangun aplikasi web terstruktur dengan arsitektur MVC, routing, autentikasi, dan Eloquent ORM.",
    usage: "Aplikasi Web Inventaris Barang serta proyek Tugas Akhir SIPAB PT. SAR.",
  },
  {
    name: "Python",
    category: "Data",
    logoPath: "/images/skills/python.svg",
    level: "Pengolahan & Analisis Data",
    description:
      "Mengolah dataset CSV, menjalankan analisis data, serta mengevaluasi performa model klasifikasi menggunakan Google Colab.",
    usage: "Analisis sentimen dan visualisasi kurva ROC Multi-class menggunakan Matplotlib.",
  },
  {
    name: "Tableau",
    category: "Data",
    logoPath: "/images/skills/tableau.svg",
    level: "Visualisasi Dashboard Data",
    description:
      "Mengubah data mentah menjadi dashboard visual interaktif agar pola, perbandingan, dan tren lebih mudah dipahami.",
    usage: "Dashboard Visualisasi Data Tenaga Kesehatan Rumah Sakit di Jawa Barat.",
  },
  {
    name: "Java",
    category: "Mobile & Desain",
    logoPath: "/images/skills/java.svg",
    level: "Pemrograman Berorientasi Objek",
    description:
      "Memahami konsep Pemrograman Berorientasi Objek (OOP), logika algoritma, dan dasar pembangunan aplikasi berbasis Java.",
    usage: "Praktikum pemrograman perkuliahan serta pengembangan dasar aplikasi di Android Studio.",
  },
  {
    name: "Android Studio",
    category: "Mobile & Desain",
    logoPath: "/images/skills/android-studio.svg",
    level: "Pengembangan Aplikasi Mobile",
    description:
      "Merancang antarmuka XML dan menghubungkan logika activity dasar untuk aplikasi mobile Android.",
    usage: "Pembuatan prototipe aplikasi mobile sederhana selama studi Manajemen Informatika.",
  },
  {
    name: "Microsoft Office",
    category: "Tools",
    logoPath: "/images/skills/microsoft-office.svg",
    level: "Word, Excel & Administrasi Data",
    description:
      "Terampil mengolah dokumen administrasi, pelaporan, serta pencatatan dan rekapitulasi data tabel di Microsoft Excel & Word.",
    usage: "Pencatatan data arsip di PT. Taspen (Persero) serta penyusunan laporan Tugas Akhir.",
  },
  {
    name: "VS Code",
    category: "Tools",
    logoPath: "/images/skills/vscode.svg",
    level: "Code Editor Utama",
    description:
      "Lingkungan kerja utama untuk menulis, men-debug, dan mengelola proyek web dengan efisien menggunakan ekstensi pendukung.",
    usage: "Digunakan sehari-hari dalam pengembangan proyek Laravel, PHP, HTML/CSS, dan Next.js.",
  },
  {
    name: "XAMPP",
    category: "Tools",
    logoPath: "/images/skills/xampp.svg",
    level: "Server Lokal & Database MySQL",
    description:
      "Menjalankan server Apache lokal serta mengelola tabel dan relasi database MySQL melalui phpMyAdmin.",
    usage: "Pengujian lokal aplikasi Laravel dan manajemen database Inventaris Barang & SIPAB.",
  },
  {
    name: "Canva",
    category: "Mobile & Desain",
    logoPath: "/images/skills/canva.svg",
    level: "Desain Grafis & Publikasi",
    description:
      "Mendesain materi publikasi visual yang konsisten, rapi, dan menarik untuk media sosial maupun presentasi.",
    usage: "Membuat template publikasi akun media sosial HIMALKOM saat menjabat Staff Operasional Infokom.",
  },
];

export const SOFT_SKILLS: SoftSkillItem[] = [
  {
    name: "Komunikasi Efektif",
    description:
      "Mampu menyampaikan ide, laporan progres, dan informasi dengan jelas baik secara lisan maupun tulisan.",
    example:
      "Koordinasi rutin dengan tim pengembang saat magang serta penyampaian informasi kegiatan di divisi Infokom HIMALKOM.",
  },
  {
    name: "Kerja Sama Tim",
    description:
      "Terbiasa berkolaborasi lintas peran dalam kelompok untuk mencapai target bersama tepat waktu.",
    example:
      "Pengujian dan perbaikan website bersama tim di PT. Surya Agrolika Reksa serta kepanitiaan acara jurusan.",
  },
  {
    name: "Manajemen Waktu",
    description:
      "Mampu mengatur prioritas antara jadwal kuliah, pengerjaan proyek, organisasi, dan tenggat waktu tugas.",
    example:
      "Menyelesaikan masa studi D3 tepat waktu dengan IPK 3,75 sembari aktif berorganisasi.",
  },
  {
    name: "Teliti dan Detail",
    description:
      "Cermat dalam memeriksa data, penulisan kode, maupun kelengkapan dokumen administrasi agar minim kesalahan.",
    example:
      "Mengelola dan menyusun arsip dokumen di PT. Taspen (Persero) dengan hasil penilaian predikat A.",
  },
  {
    name: "Tanggung Jawab",
    description:
      "Menjalankan setiap tugas yang diberikan dengan penuh komitmen hingga selesai sesuai standar yang diharapkan.",
    example:
      "Menuntaskan pengembangan dan dokumentasi proyek Tugas Akhir SIPAB PT. SAR.",
  },
  {
    name: "Disiplin",
    description:
      "Konsisten menjaga ketepatan waktu, etika kerja, dan aturan yang berlaku di lingkungan akademik maupun industri.",
    example:
      "Mematuhi jadwal kerja dan prosedur operasional selama menjalani praktik magang di dua instansi.",
  },
  {
    name: "Adaptasi Cepat",
    description:
      "Cepat mempelajari alur kerja, perangkat lunak, maupun lingkungan tim yang baru.",
    example:
      "Beradaptasi dari lingkungan administrasi arsip BUMN ke lingkungan pengembangan website perusahaan perkebunan.",
  },
  {
    name: "Problem Solving",
    description:
      "Mampu mengidentifikasi kendala teknis maupun operasional dan mencari solusi yang terstruktur.",
    example:
      "Menemukan solusi perbaikan bug saat pengujian website serta merancang alur peminjaman alat berat yang lebih efisien.",
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: "sar",
    company: "PT. Surya Agrolika Reksa",
    role: "Web Development Intern",
    period: "1 Juli 2025 – 31 Agustus 2025",
    note: "Sesuai sertifikat magang (Juli 2025 – 15 Agustus 2025). Anda dapat mengubah teks periode ini di src/data/portfolio.ts jika perlu.",
    highlights: [
      "Berpartisipasi dalam pengembangan website company profile perusahaan.",
      "Mengelola data dan informasi yang ditampilkan pada website.",
      "Melakukan pengujian fungsionalitas dan perbaikan website bersama tim.",
    ],
    photos: [
      {
        path: "/images/internship/sar-1.jpeg",
        caption: "Tim mahasiswa magang di depan kantor sentral PT. Surya Agrolika Reksa",
      },
      {
        path: "/images/internship/sar-2.jpeg",
        caption: "Diskusi dan pengerjaan pengembangan website bersama tim di ruang kerja",
      },
    ],
  },
  {
    id: "taspen",
    company: "PT. Taspen (Persero) Pematang Siantar",
    role: "Praktek Kerja Lapangan — Pengelolaan Arsip & Data",
    period: "Juni 2022 – Oktober 2022",
    highlights: [
      "Membantu mengelola, mengelompokkan, dan menyusun dokumen arsip perusahaan.",
      "Melakukan pencatatan dan rekapitulasi data arsip secara rapi menggunakan Microsoft Excel.",
      "Meraih predikat penilaian A atas kinerja dan kedisiplinan selama 4 bulan PKL.",
    ],
    photos: [
      {
        path: "/images/internship/taspen-1.jpeg",
        caption: "Foto bersama rekan PKL di PT. Taspen (Persero) Cabang Pematangsiantar",
      },
      {
        path: "/images/internship/taspen-2.jpeg",
        caption: "Aktivitas pengelolaan arsip dokumen dan pencatatan data menggunakan komputer",
      },
    ],
  },
];

export const ORGANIZATIONS: OrganizationItem[] = [
  {
    id: "danus",
    division: "DANUS (Dana & Usaha)",
    role: "Staff Kewirausahaan",
    period: "Februari – Desember 2025",
    organization: "Himpunan Mahasiswa Jurusan Ilmu Komputer (HIMALKOM) FMIPA UNRI",
    highlights: [
      "Membantu pelaksanaan berbagai kegiatan kewirausahaan organisasi.",
      "Berpartisipasi aktif dalam kegiatan usaha bersama untuk mendukung pendanaan program.",
      "Bekerja sama dengan anggota tim dalam menjalankan program kerja biro.",
    ],
    photos: [
      {
        path: "/images/organization/danus-1.jpg",
        caption: "Pelantikan pengurus Himpunan Mahasiswa Jurusan Ilmu Komputer",
      },
      {
        path: "/images/organization/danus-2.jpeg",
        caption: "Dokumentasi kebersamaan pengurus Biro Dana dan Usaha",
      },
      {
        path: "/images/organization/danus-3.JPG",
        caption: "Kegiatan kolaborasi tim di lingkungan kampus",
      },
    ],
  },
  {
    id: "infokom",
    division: "INFOKOM (Informasi & Komunikasi)",
    role: "Staff Operasional",
    period: "Februari – Desember 2024",
    organization: "Himpunan Mahasiswa Jurusan Ilmu Komputer (HIMALKOM) FMIPA UNRI",
    highlights: [
      "Mendesain template publikasi visual untuk media sosial organisasi.",
      "Mendokumentasikan berbagai kegiatan dan acara resmi organisasi.",
      "Mengelola akun media sosial Himpunan serta menyebarkan informasi kegiatan secara berkala.",
    ],
    photos: [
      {
        path: "/images/organization/infokom-1.jpg",
        caption: "Pelantikan dan serah terima jabatan pengurus HIMALKOM",
      },
      {
        path: "/images/organization/infokom-2.jpeg",
        caption: "Foto studio tim Divisi Informasi & Komunikasi",
      },
      {
        path: "/images/organization/infokom-3.JPG",
        caption: "Dokumentasi acara kebersamaan pengurus",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "inventaris-barang",
    title: "Aplikasi Web Inventaris Barang",
    category: "Web Development",
    year: "2025",
    summary:
      "Sistem informasi berbasis web untuk pencatatan, pemantauan stok, dan pengelolaan data inventaris barang secara terstruktur.",
    details: [
      "Halaman login autentikasi pengguna dengan notifikasi status interaktif.",
      "Manajemen data barang masuk, keluar, dan laporan inventaris berbasis database.",
      "Antarmuka bersih dengan latar visual kampus dan navigasi yang mudah dipahami.",
    ],
    techStack: ["Laravel", "PHP", "MySQL", "HTML5", "CSS3"],
    imagePath: "/images/projects/inventaris-barang.jpeg",
  },
  {
    id: "sipab-sar",
    title: "SIPAB PT. SAR — Sistem Informasi Peminjaman Alat Berat (Tugas Akhir)",
    category: "Web Development",
    year: "2025 – 2026",
    summary:
      "Aplikasi web Tugas Akhir D3 Manajemen Informatika untuk mendigitalkan proses pengajuan, persetujuan, dan pemantauan peminjaman alat berat pada studi kasus PT. Surya Agrolika Reksa.",
    details: [
      "Menggantikan pencatatan manual menjadi sistem terpusat untuk memantau ketersediaan unit, jadwal peminjaman, dan riwayat pengembalian.",
      "Dilengkapi manajemen hak akses pengguna (Admin & Peminjam) mulai dari registrasi akun hingga pengelolaan transaksi peminjaman.",
      "Dibangun berbasis framework Laravel dan database MySQL dengan antarmuka yang ringkas dan mudah digunakan oleh staf operasional.",
    ],
    techStack: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    imagePath: "/images/projects/sipab-sar.jpeg",
  },
  {
    id: "tableau-nakes",
    title: "Dashboard Visualisasi Data Tenaga Kesehatan Jabar",
    category: "Data & Visualisasi",
    year: "2025",
    summary:
      "Dashboard interaktif menggunakan Tableau untuk memetakan distribusi jumlah tenaga kesehatan rumah sakit di Jawa Barat berdasarkan kategori, gender, dan wilayah.",
    details: [
      "Menampilkan tren jumlah tenaga kesehatan per tahun dan per kategori profesi.",
      "Perbandingan distribusi gender tenaga kesehatan serta pemetaan di berbagai kabupaten/kota.",
      "Memudahkan pembacaan pola persebaran SDM kesehatan melalui grafik batang, donat, dan area.",
    ],
    techStack: ["Tableau", "Data Visualization", "Excel"],
    imagePath: "/images/projects/tableau-nakes.png",
  },
  {
    id: "roc-sentimen",
    title: "Analisis Sentimen & Evaluasi ROC Curve Multi-Class",
    category: "Data & Visualisasi",
    year: "2025",
    summary:
      "Eksperimen klasifikasi sentimen menggunakan Python di Google Colab dengan evaluasi performa model melalui kurva ROC Multi-class (Positif, Netral, Negatif).",
    details: [
      "Pengolahan dataset hasil sentimen (CSV) menggunakan Python.",
      "Evaluasi akurasi klasifikasi multi-kelas dengan skor AUC (Negatif 0.89, Netral 0.79, Positif 0.87).",
      "Visualisasi kurva True Positive Rate vs False Positive Rate yang informatif.",
    ],
    techStack: ["Python", "Google Colab", "Machine Learning", "Matplotlib"],
    imagePath: "/images/projects/roc-sentimen.jpg",
  },
  {
    id: "portofolio-web",
    title: "Website Portofolio Pribadi",
    category: "Web Development",
    year: "2026",
    summary:
      "Website profil dan karya pribadi untuk merangkum riwayat pendidikan, pengalaman magang, organisasi, projek, hingga sertifikat secara rapi dan responsif.",
    details: [
      "Tampilan adaptif untuk layar desktop maupun mobile dengan fitur mode terang & gelap.",
      "Navigasi interaktif, filter kategori karya & sertifikat, serta pratinjau gambar layar penuh.",
      "Galeri media sosial berbentuk layar ponsel yang dapat digeser antar platform.",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    imagePath: "/images/projects/portofolio-web.png",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-sar",
    title: "Sertifikat Penghargaan Magang Praktik Jurusan",
    issuer: "PT. Surya Agrolika Reksa",
    category: "Magang",
    date: "Agustus 2025",
    imagePath: "/images/certificates/magang-sar.jpg",
  },
  {
    id: "cert-taspen",
    title: "Sertifikat Praktek Kerja Lapangan (Predikat A)",
    issuer: "PT. Taspen (Persero) Cabang Pematangsiantar",
    category: "Magang",
    date: "Oktober 2022",
    imagePath: "/images/certificates/magang-taspen.jpg",
  },
  {
    id: "cert-myskill-forms",
    title: "Frontend HTML — Forms and The Implementation",
    issuer: "MySkill E-Learning",
    category: "Pelatihan",
    date: "Oktober 2026",
    imagePath: "/images/certificates/myskill-html-forms.jpg",
  },
  {
    id: "cert-myskill-class",
    title: "Frontend HTML — HTML Class and ID",
    issuer: "MySkill E-Learning",
    category: "Pelatihan",
    date: "Oktober 2026",
    imagePath: "/images/certificates/myskill-html-class.jpg",
  },
  {
    id: "cert-myskill-excel-1",
    title: "Microsoft Excel Basic — Microsoft Excel Features",
    issuer: "MySkill E-Learning",
    category: "Pelatihan",
    date: "Oktober 2026",
    imagePath: "/images/certificates/myskill-excel-features.jpg",
  },
  {
    id: "cert-myskill-excel-2",
    title: "Microsoft Excel Basic — Exploring Home Tab",
    issuer: "MySkill E-Learning",
    category: "Pelatihan",
    date: "Oktober 2026",
    imagePath: "/images/certificates/myskill-excel-hometab.jpg",
  },
  {
    id: "cert-danus-apresiasi",
    title: "Sertifikat Apresiasi Staff Biro Kewirausahaan (Danus)",
    issuer: "HIMALKOM FMIPA Universitas Riau",
    category: "Organisasi & Panitia",
    date: "Desember 2025",
    imagePath: "/images/certificates/apresiasi-danus.jpeg",
  },
  {
    id: "cert-csf",
    title: "Anggota Bidang Acara — Computer Science Festival 2025",
    issuer: "Jurusan Ilmu Komputer FMIPA UNRI",
    category: "Organisasi & Panitia",
    date: "November 2025",
    imagePath: "/images/certificates/panitia-csf-2025.jpeg",
  },
  {
    id: "cert-smm",
    title: "Panitia Sekolah Multimedia I 2024",
    issuer: "HIMALKOM FMIPA Universitas Riau",
    category: "Organisasi & Panitia",
    date: "Oktober 2024",
    imagePath: "/images/certificates/panitia-smm-2024.jpeg",
  },
  {
    id: "cert-milad",
    title: "Panitia Milad HIMALKOM XVII 2024",
    issuer: "HIMALKOM FMIPA Universitas Riau",
    category: "Organisasi & Panitia",
    date: "Oktober 2024",
    imagePath: "/images/certificates/panitia-milad-2024.png",
  },
  {
    id: "cert-sidang-pleno",
    title: "Panitia Sidang Pleno Jurusan Ilmu Komputer 2024",
    issuer: "HIMALKOM FMIPA Universitas Riau",
    category: "Organisasi & Panitia",
    date: "Juni 2024",
    imagePath: "/images/certificates/panitia-sidang-pleno-2024.jpg",
  },
  {
    id: "cert-lik",
    title: "Panitia  Ilmu Komputer II",
    issuer: "HIMALKOM FMIPA Universitas Riau",
    category: "Organisasi & Panitia",
    date: "Juni 2024",
    imagePath: "/images/certificates/panitia-lik-2024.jpg",
  },
  {
    id: "cert-musta",
    title: "Panitia Musyawarah Tahunan XXI Ilmu Komputer 2023",
    issuer: "HIMALKOM FMIPA Universitas Riau",
    category: "Organisasi & Panitia",
    date: "2023",
    imagePath: "/images/certificates/panitia-musta-2024.jpg",
  },
  {
    id: "cert-web-campus",
    title: "Participant — Web On Campus FMIPA Universitas Riau",
    issuer: "Teknokratia & Himalkom FMIPA UNRI",
    category: "Seminar",
    date: "Oktober 2024",
    imagePath: "/images/certificates/seminar-web-on-campus.jpg",
  },
  {
    id: "cert-semnas",
    title: "Peserta Seminar Nasional — Komunikasi & Self-Empowerment",
    issuer: "Seminar Nasional Indonesia",
    category: "Seminar",
    date: "Mei 2024",
    imagePath: "/images/certificates/seminar-nasional-2024.jpg",
  },
];

export const SOCIAL_MEDIA: SocialMediaItem[] = [
  {
    id: "instagram",
    platform: "Instagram",
    handle: "@lovitaa_1805",
    displayName: "Lovita Raehani Putri",
    tagline: "Keseharian, dokumentasi selama kuliah.",
    url: "https://instagram.com/lovitaa_1805",
    ctaLabel: "Buka Instagram",
    screenshotPath: "/images/sosmed/instagram.jpeg",
  },
  {
    id: "tiktok",
    platform: "TikTok",
    handle: "@lovitaraehaniputri",
    displayName: "lvtrhnptr",
    tagline: "Video singkat seputar kuliah",
    url: "https://www.tiktok.com/@lovitaraehaniputri",
    ctaLabel: "Buka TikTok",
    screenshotPath: "/images/sosmed/tiktok.jpeg",
  },
  {
    id: "facebook",
    platform: "Facebook",
    handle: "Lovita Raehani Putri",
    displayName: "Lovita Raehani Putri",
    tagline: "Terhubung bersama teman & keluarga.",
    url: "https://www.facebook.com/",
    ctaLabel: "Buka Facebook",
    screenshotPath: "/images/sosmed/facebook.jpeg",
  },
];
