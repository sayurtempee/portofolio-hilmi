/**
 * Data terpusat portofolio Hilmi Aliza.
 * Ubah file ini untuk memperbarui profil, kontak, galeri, foto hobi, dan daftar proyek.
 * Seluruh gambar merujuk ke folder `public/images/` dengan path root `/images/...`.
 */

export const siteConfig = {
  brand: "farishilmializa",
  githubUsername: "sayurtempee",
  githubRepo: "sayurtempee/portofolio-hilmi",
  githubRemoteSsh: "git@github.com:sayurtempee/portofolio-hilmi.git",
  githubBranch: "main",
  publicUrl: "https://my-porto.hilmializa.my.id/",
  deployWorkflow: "GitHub Actions → Build (dist/) → cPanel FTP",
};

export const profile = {
  name: "Faris Hilmi Aliza",
  shortName: "Hilmi",
  handle: "@sayurtempee",
  role: "Web Development & AI Automation Engineer Learner",
  availability: "Terbuka untuk kolaborasi & proyek web",
  location: "Indonesia",
  headline:
    "Merancang antarmuka web yang tenang, cepat, dan siap rilis otomatis.",
  summary:
    "Saya fokus membangun pengalaman web modern dengan React dan Tailwind CSS sambil memperdalam otomasi alur kerja, Docker, dan pipeline CI/CD berbasis GitHub Actions agar setiap perubahan kode bisa tayang rapi tanpa repot.",
  avatar: "/images/profile.jpg",
  avatarAlt: "Foto profil Hilmi Aliza",
  navAvatar: "/images/nav-pp.jpg",
  navAvatarAlt: "Avatar ilustrasi Hilmi Aliza",
  highlights: [
    { label: "Fokus Utama", value: "React & Laravel" },
    { label: "Alur Rilis", value: "GitHub Actions" },
    { label: "Otomasi", value: "Docker & n8n" },
  ],
  skillGroups: [
    {
      title: "Frontend & Backend",
      description:
        "Membangun komponen modular, responsif, dan nyaman dipakai di berbagai ukuran layar serta mode gelap/terang.",
      items: [
        "Laravel",
        "React",
        "Vite",
        "Tailwind CSS",
        "JavaScript (ES6+)",
        "Responsive UI",
        "Accessibility",
      ],
    },
    {
      title: "Data",
      description:
        "Merancang REST API, skema database terstruktur, serta integrasi webhook antar layanan.",
      items: ["Laravel", "PHP", "MariaDB", "REST API", "Webhook"],
    },
    {
      title: "DevOps & Otomasi",
      description:
        "Menghubungkan repositori ke pipeline otomatis untuk build, deployment, dan notifikasi sistem.",
      items: [
        "Git & GitHub",
        "GitHub Actions",
        "Docker",
        "Linux",
        "Cloudflare",
        "n8n automations",
      ],
    },
  ],
};

/**
 * ============================================================================
 * PANDUAN EDIT FOTO "HOBI & FOTOGRAFI" (`/images/hobies/1.jpg` – `25.jpg`)
 * ============================================================================
 * Untuk mengganti kata-kata/catatan pada tiap foto, cukup ubah field berikut:
 *   - title     : Judul singkat foto
 *   - note      : Catatan atau kata-kata personal (ditampilkan di kartu, hover
 *                 overlay, dan modal/lightbox pratinjau besar)
 *   - startDate : Opsional (isi string seperti "Sep 2026" atau biarkan null)
 *   - endDate   : Opsional (isi string seperti "Okt 2026" atau biarkan null)
 *
 * Tips: Field `caption` disalin otomatis dari `note` jika tidak diisi manual.
 */
export const hobbyPhotos = [
  {
    id: "hobby-1",
    src: "/images/hobies/1.jpg",
    title: "Merah Kecil di Gelap Malam",
    note: "Di antara bayang-bayang malam, satu titik merah tetap menyala. Kadang, cahaya paling sederhana justru paling sulit dilupakan.",
    startDate: null,
    endDate: null,
    tone: "sage",
  },
  {
    id: "hobby-2",
    src: "/images/hobies/2.jpg",
    title: "Sabit Tipis Penjaga Malam",
    note: "Bulan tampak kecil, tetapi cukup untuk membuat langit yang sunyi terasa punya teman.",
    startDate: null,
    endDate: null,
    tone: "slate",
  },
  {
    id: "hobby-3",
    src: "/images/hobies/3.jpg",
    title: "Sepotong Cahaya di Luas Gelap",
    note: "Tak perlu memenuhi seluruh langit untuk terlihat indah. Sepotong cahaya pun sudah cukup untuk mengingatkan bahwa gelap bukan segalanya.",
    startDate: null,
    endDate: null,
    tone: "sand",
  },
  {
    id: "hobby-4",
    src: "/images/hobies/4.jpg",
    title: "Bulan yang Menemani Pulang",
    note: "Di tengah langit malam yang lapang, bulan hadir tanpa banyak suara—seperti teman yang mengerti kapan harus menemani.",
    startDate: null,
    endDate: null,
    tone: "mist",
  },
  {
    id: "hobby-5",
    src: "/images/hobies/5.jpg",
    title: "Senyum Tipis dari Langit",
    note: "Lengkung kecil di kejauhan ini terasa seperti senyum: singkat, tenang, dan datang tepat saat dibutuhkan.",
    startDate: null,
    endDate: null,
    tone: "stone",
  },
  {
    id: "hobby-6",
    src: "/images/hobies/6.jpg",
    title: "Senja yang Menyimpan Warna",
    note: "Warna jingga perlahan berpamitan di balik pepohonan. Hari boleh usai, tetapi hangatnya masih tertinggal di ingatan.",
    startDate: null,
    endDate: null,
    tone: "sage",
  },
  {
    id: "hobby-7",
    src: "/images/hobies/7.jpg",
    title: "Nyala Merah di Balik Sunyi",
    note: "Satu cahaya merah muncul di antara siluet yang nyaris tak terlihat. Ada hal-hal kecil yang baru tampak ketika kita mau berhenti sejenak.",
    startDate: null,
    endDate: null,
    tone: "slate",
  },
  {
    id: "hobby-8",
    src: "/images/hobies/8.jpg",
    title: "Awan di Ambang Terang",
    note: "Cahaya menyentuh tepi awan dan mengubah langit biasa menjadi pemandangan yang membuat langkah terasa lebih ringan.",
    startDate: null,
    endDate: null,
    tone: "sand",
  },
  {
    id: "hobby-9",
    src: "/images/hobies/9.jpg",
    title: "Langit yang Tak Pernah Sama",
    note: "Awan dan cahaya terus bergerak, bahkan ketika kita hanya memandangnya sebentar. Mungkin itu sebabnya setiap sore terasa istimewa.",
    startDate: null,
    endDate: null,
    tone: "mist",
  },
  {
    id: "hobby-10",
    src: "/images/hobies/10.jpg",
    title: "Bulan Kecil, Hening yang Luas",
    note: "Di tengah gelap yang begitu luas, bulan mengajarkan bahwa kehadiran tak harus ramai untuk terasa berarti.",
    startDate: null,
    endDate: null,
    tone: "stone",
  },
  {
    id: "hobby-11",
    src: "/images/hobies/11.jpg",
    title: "Cahaya yang Membelah Awan",
    note: "Sinar matahari jatuh perlahan di sela awan. Pemandangan sederhana ini seperti jeda kecil setelah hari yang panjang.",
    startDate: null,
    endDate: null,
    tone: "sage",
  },
  {
    id: "hobby-12",
    src: "/images/hobies/12.jpg",
    title: "Saat Langit Membuka Jalan",
    note: "Cahaya menembus awan dan membentang di langit. Seolah mengingatkan: selalu ada jalan terang, meski sempat tertutup.",
    startDate: null,
    endDate: null,
    tone: "slate",
  },
  {
    id: "hobby-13",
    src: "/images/hobies/13.jpg",
    title: "Lengkung Tipis di Keheningan",
    note: "Bulan sabit yang sederhana mengisi langit tanpa perlu menjadi pusat perhatian—indah dengan caranya sendiri.",
    startDate: null,
    endDate: null,
    tone: "sand",
  },
  {
    id: "hobby-14",
    src: "/images/hobies/14.jpg",
    title: "Senja di Atas Rumah-Rumah",
    note: "Langit berwarna lembut, hamparan hijau, dan rumah-rumah yang mulai tenang. Ada rasa pulang dalam pemandangan yang akrab ini.",
    startDate: null,
    endDate: null,
    tone: "mist",
  },
  {
    id: "hobby-15",
    src: "/images/hobies/15.jpg",
    title: "Sabit yang Tak Banyak Bicara",
    note: "Kecil di antara gelap, tetapi cukup untuk menarik mata ke atas. Malam pun terasa sedikit lebih dekat.",
    startDate: null,
    endDate: null,
    tone: "stone",
  },
  {
    id: "hobby-16",
    src: "/images/hobies/16.jpg",
    title: "Cahaya Tenang di Atas Sana",
    note: "Bulan menggantung dalam sunyi, mengingatkan bahwa tak semua hal perlu dijelaskan—sebagian cukup dinikmati.",
    startDate: null,
    endDate: null,
    tone: "sage",
  },
  {
    id: "hobby-17",
    src: "/images/hobies/17.jpg",
    title: "Senyum Langit Tengah Malam",
    note: "Lengkung bulan yang tipis tampak seperti senyum kecil di tengah malam. Rasanya seperti mendapat kabar baik tanpa kata-kata.",
    startDate: null,
    endDate: null,
    tone: "slate",
  },
  {
    id: "hobby-18",
    src: "/images/hobies/18.jpg",
    title: "Bulan dalam Sepi yang Damai",
    note: "Sebuah cahaya kecil, langit yang luas, dan waktu yang terasa melambat. Momen seperti ini mengajak kita bernapas lebih lega.",
    startDate: null,
    endDate: null,
    tone: "sand",
  },
  {
    id: "hobby-19",
    src: "/images/hobies/19.jpg",
    title: "Jalan Kecil Menuju Senja",
    note: "Di tepi jalan dan hamparan sawah, senja datang pelan-pelan. Pemandangan ini mengingatkan bahwa perjalanan pun bisa seindah tujuan.",
    startDate: null,
    endDate: null,
    tone: "mist",
  },
  {
    id: "hobby-20",
    src: "/images/hobies/20.jpg",
    title: "Satu Titik yang Menenangkan",
    note: "Bulan tampak seperti titik kecil di langit yang luas. Kadang, memandang jauh sebentar cukup untuk merapikan pikiran.",
    startDate: null,
    endDate: null,
    tone: "stone",
  },
  {
    id: "hobby-21",
    src: "/images/hobies/21.jpg",
    title: "Teman Sunyi di Langit Malam",
    note: "Cahayanya jauh, namun terasa akrab. Ada ketenangan yang datang ketika kita ingat bahwa langit selalu menemani dari atas sana.",
    startDate: null,
    endDate: null,
    tone: "sage",
  },
  {
    id: "hobby-22",
    src: "/images/hobies/22.jpg",
    title: "Awan yang Berpamit pada Cahaya",
    note: "Awan menangkap sisa terang hari, sementara langit perlahan berubah warna. Tak semua perpisahan harus terasa menyedihkan.",
    startDate: null,
    endDate: null,
    tone: "slate",
  },
  {
    id: "hobby-23",
    src: "/images/hobies/23.jpg",
    title: "Bulan Sabit, Harapan Utuh",
    note: "Bentuknya belum penuh, tetapi cahayanya tetap hadir. Sebuah pengingat lembut bahwa proses yang belum selesai tetap layak dirayakan.",
    startDate: null,
    endDate: null,
    tone: "sand",
  },
  {
    id: "hobby-24",
    src: "/images/hobies/24.jpg",
    title: "Lengkung Cahaya di Langit Luas",
    note: "Di antara gelap dan hening, lengkung kecil itu tetap bertahan. Barangkali harapan memang sering hadir sesederhana ini.",
    startDate: null,
    endDate: null,
    tone: "mist",
  },
  {
    id: "hobby-25",
    src: "/images/hobies/25.jpg",
    title: "Sebelum Malam Benar-Benar Usai",
    note: "Bulan menjadi penutup hari yang tenang. Semoga esok membawa cahaya baru, setenang yang tertinggal di langit malam ini.",
    startDate: null,
    endDate: null,
    tone: "stone",
  },
].map((photo) => ({
  ...photo,
  caption: photo.caption ?? photo.note,
}));

/**
 * Item galeri utama yang menggabungkan:
 * - "Foto Diri"        : profile.jpg & nav-pp.jpg
 * - "Proyek"           : screenshot web & aplikasi asli di public/images/
 * - "Belajar & DevOps" : dokumentasi belajar Docker & otomasi n8n
 * - "Hobi & Fotografi" : seluruh 25 foto dari hobbyPhotos (/images/hobies/1.jpg–25.jpg)
 */
const featuredGalleryItems = [
  {
    id: "gal-profile-main",
    title: "Potret Profil Utama",
    category: "Foto Diri",
    src: "/images/profile.jpg",
    image: "/images/profile.jpg",
    alt: "Foto profil resmi Hilmi Aliza",
    note: "Foto profil utama yang digunakan pada bagian Hero portofolio ini.",
    imgClassName: "object-cover object-top",
    startDate: null,
    endDate: null,
    tone: "sage",
  },
  {
    id: "gal-profile-avatar",
    title: "Avatar Ilustrasi Navigasi",
    category: "Foto Diri",
    src: "/images/nav-pp.jpg",
    image: "/images/nav-pp.jpg",
    alt: "Ilustrasi avatar Hilmi Aliza untuk navigasi",
    note: "Karakter avatar bernuansa senja yang menjadi identitas visual kecil di bilah navigasi.",
    startDate: null,
    endDate: null,
    tone: "sand",
  },
  {
    id: "gal-project-uic-press",
    title: "UIC Press — Portal Penerbitan Buku",
    category: "Proyek",
    src: "/images/uic_press_ibnu_chaldun.png",
    image: "/images/uic_press_ibnu_chaldun.png",
    alt: "Tampilan portal penerbitan buku UIC Press Universitas Ibnu Chaldun",
    note: "Antarmuka portal penerbitan buku akademik lengkap dengan navigasi layanan, panduan, dan pelacakan progres.",
    startDate: null,
    endDate: null,
    tone: "sage",
  },
  {
    id: "gal-project-gssi",
    title: "Sistem Keuangan GSSI",
    category: "Proyek",
    src: "/images/web-bendahara-gssi.png",
    image: "/images/web-bendahara-gssi.png",
    alt: "Tampilan beranda Sistem Keuangan GSSI",
    note: "Aplikasi monitoring kas dan rekapitulasi anggaran organisasi dengan tema gelap yang bersih.",
    startDate: null,
    endDate: null,
    tone: "slate",
  },
  {
    id: "gal-project-photoboth",
    title: "H2SN Photo Booth Web App",
    category: "Proyek",
    src: "/images/web_photoboth.png",
    image: "/images/web_photoboth.png",
    alt: "Tampilan aplikasi web H2SN Photo Booth",
    note: "Eksperimen photo booth berbasis web dengan timer 3s/5s/10s, grid kisi, filter, dan unggah foto 4 slot.",
    startDate: null,
    endDate: null,
    tone: "mist",
  },
  {
    id: "gal-project-game",
    title: "Sayurtempee Retro Mini-Game Hub",
    category: "Proyek",
    src: "/images/project-game-main-github.png",
    image: "/images/project-game-main-github.png",
    alt: "Tampilan halaman utama koleksi mini-game web retro",
    note: "Hub koleksi mini-game klasik bergaya pixel: Space Game, Snake, Flappy Bird, dan Tic Tac Toe.",
    startDate: null,
    endDate: null,
    tone: "slate",
  },
  {
    id: "gal-project-fifii",
    title: "Kelompok FIFII — Showcase Dark Mode",
    category: "Proyek",
    src: "/images/fifii-dark.png",
    image: "/images/fifii-dark.png",
    alt: "Tampilan landing page kuliner Kelompok FIFII dalam mode gelap",
    note: "Landing page bertema gelap dengan sentuhan warna hangat untuk menampilkan menu dessert Kelompok FIFII.",
    startDate: null,
    endDate: null,
    tone: "sand",
  },
  {
    id: "gal-learn-docker",
    title: "Eksplorasi Docker Desktop & Terminal Git",
    category: "Belajar & DevOps",
    src: "/images/learning-docker.jpeg",
    image: "/images/learning-docker.jpeg",
    alt: "Dokumentasi belajar Docker Desktop dan terminal di Linux",
    note: "Momen belajar mengelola container Docker sambil merapikan SSH key dan push repositori lewat terminal Linux.",
    startDate: null,
    endDate: null,
    tone: "slate",
  },
  {
    id: "gal-learn-n8n",
    title: "Otomasi Notifikasi Git Push (n8n + Telegram)",
    category: "Belajar & DevOps",
    src: "/images/learning-n8n-automations.png",
    image: "/images/learning-n8n-automations.png",
    alt: "Dokumentasi workflow n8n untuk notifikasi git push ke bot Telegram",
    note: "Alur webhook n8n yang menerima event push GitHub lalu meneruskan detail commit otomatis ke bot Telegram.",
    startDate: null,
    endDate: null,
    tone: "mist",
  },
];

export const galleryItems = [
  ...featuredGalleryItems.map((item) => ({
    ...item,
    caption: item.caption ?? item.note,
    description: item.note,
  })),
  ...hobbyPhotos.map((photo) => ({
    id: photo.id,
    title: photo.title,
    category: "Hobi & Fotografi",
    src: photo.src,
    image: photo.src,
    alt: `${photo.title} — ${photo.note}`,
    note: photo.note,
    caption: photo.caption,
    description: photo.note,
    startDate: photo.startDate,
    endDate: photo.endDate,
    tone: photo.tone,
  })),
];

export const galleryCategoryOrder = [
  "Semua",
  "Hobi & Fotografi",
  "Proyek",
  "Belajar & DevOps",
  "Foto Diri",
];

/**
 * Daftar proyek & dokumentasi eksplorasi teknis dengan screenshot asli.
 */
export const projects = [
  {
    id: "uic-press-ibnu-chaldun",
    title: "UIC Press — Portal Penerbitan Buku",
    category: "Web Application",
    year: "2026",
    description:
      "Portal layanan penerbitan buku untuk Universitas Ibnu Chaldun yang menampilkan alur layanan, pengajuan ISBN, panduan penulis, pencarian buku, serta fitur pantau progres naskah.",
    tech: ["Laravel", "Tailwind CSS", "Responsive UI", "PHP"],
    image: "/images/uic_press_ibnu_chaldun.png",
    demoUrl: "",
    repoUrl: "https://github.com/sayurtempee",
    featured: true,
    tone: "sage",
  },
  {
    id: "web-bendahara-gssi",
    title: "Sistem Keuangan GSSI",
    category: "Web Application",
    year: "2026",
    description:
      "Aplikasi pengelolaan keuangan organisasi Gerakan Siswa Siswi Indonesia (GSSI) untuk monitoring iuran anggota (Kas GSSI) dan rekapitulasi anggaran (Laporan Kas) dalam antarmuka gelap yang fokus.",
    tech: ["Web App", "Dashboard UI", "Financial Log", "Dark UI"],
    image: "/images/web-bendahara-gssi.png",
    demoUrl: "",
    repoUrl: "https://github.com/sayurtempee",
    featured: true,
    tone: "slate",
  },
  {
    id: "web-photoboth",
    title: "H2SN Photo Booth Web App",
    category: "Web Application",
    year: "2026",
    description:
      "Aplikasi photo booth interaktif langsung di browser dengan timer hitung mundur (3s, 5s, 10s), panduan kisi, efek filter, fitur pencahayaan, unggah foto manual, dan pratinjau hasil 4 slot.",
    tech: ["JavaScript", "Web Camera API", "Tailwind CSS", "UI/UX"],
    image: "/images/web_photoboth.png",
    demoUrl: "",
    repoUrl: "https://github.com/sayurtempee",
    featured: false,
    tone: "mist",
  },
  {
    id: "retro-game-hub",
    title: "Sayurtempee Retro Mini-Game Hub",
    category: "Mini-Game Web",
    year: "2025",
    description:
      "Halaman utama bernuansa pixel-art yang menghimpun beberapa mini-game web ringan: Space Game, Snake, Flappy Bird, dan Tic Tac Toe dengan riwayat skor.",
    tech: ["HTML5", "CSS3", "JavaScript", "Canvas"],
    image: "/images/project-game-main-github.png",
    demoUrl: "",
    repoUrl: "https://github.com/sayurtempee",
    featured: false,
    tone: "slate",
  },
  {
    id: "fifii-dark-landing",
    title: "Kelompok FIFII — Landing Page Kuliner",
    category: "Landing Page & UI",
    year: "2025",
    description:
      "Website profil dan katalog menu dessert untuk Kelompok FIFII dengan pendekatan visual dark mode hangat, navigasi ringkas, dan dukungan peralihan tema.",
    tech: ["HTML", "CSS", "JavaScript", "Dark Mode"],
    image: "/images/fifii-dark.png",
    demoUrl: "",
    repoUrl: "https://github.com/sayurtempee",
    featured: false,
    tone: "sand",
  },
  {
    id: "learning-n8n-automations",
    title: "Otomasi Notifikasi Git Push (n8n)",
    category: "DevOps & Automation",
    year: "2026",
    description:
      "Eksperimen workflow n8n yang menghubungkan webhook GitHub, logika percabangan If, dan bot Telegram untuk mengirim laporan setiap push (repo, branch, commit hash, dan pesan commit) secara otomatis.",
    tech: ["n8n", "Webhook", "Telegram Bot", "GitHub"],
    image: "/images/learning-n8n-automations.png",
    demoUrl: "",
    repoUrl: "https://github.com/sayurtempee",
    featured: false,
    tone: "mist",
  },
  {
    id: "learning-docker-lab",
    title: "Catatan Belajar Docker & Linux Workflow",
    category: "DevOps & Automation",
    year: "2026",
    description:
      "Dokumentasi eksplorasi Docker Desktop di lingkungan Linux, pengelolaan container dan image, konfigurasi autentikasi SSH Git, serta kebiasaan kerja terminal untuk mendukung alur CI/CD.",
    tech: ["Docker", "Linux", "Git & SSH", "CI/CD"],
    image: "/images/learning-docker.jpeg",
    demoUrl: "",
    repoUrl: "https://github.com/sayurtempee/portofolio-hilmi",
    featured: false,
    tone: "slate",
  },
];

export const contacts = {
  email: "farishilmiializa@gmail.com",
  tiktokHandle: "@miiimoyys",
  tiktokUrl: "https://www.tiktok.com/@miiimoyys",
  instagramHandle: "@miimoyys",
  instagramUrl: "https://www.instagram.com/miimoyys",
  githubUrl: `https://github.com/${siteConfig.githubUsername}`,
  note: "Punya ide proyek, ingin berdiskusi soal frontend/otomasi, atau sekadar menyapa? Pilih kanal yang paling nyaman di bawah ini.",
};

/**
 * Fallback repositori yang ditampilkan apabila GitHub API sedang rate-limit
 * atau tidak dapat dijangkau dari browser.
 */
export const fallbackGithubRepos = [
  {
    id: "fallback-porto",
    name: "portofolio-hilmi",
    description:
      "Website portofolio pribadi modern berbasis React + Vite + Tailwind CSS dengan auto-deploy GitHub Actions.",
    html_url: "https://github.com/sayurtempee/portofolio-hilmi",
    homepage: "https://my-porto.hilmializa.my.id/",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: null,
    updated_at: null,
    fork: false,
  },
];
