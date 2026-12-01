// Screenshots for the portfolio projects that currently have project-specific visuals.
import ecommerce1 from "@/assets/ecommerce-1.jpg";
import ecommerce2 from "@/assets/ecommerce-2.jpg";
import ecommerce3 from "@/assets/ecommerce-3.jpg";
import e2eProject1 from "@/assets/e2eProject-1.png";
import e2eProject2 from "@/assets/e2eProject-2.png";
import e2eProject3 from "@/assets/e2eProject-3.png";
import twp90_1 from "@/assets/twp90-1.jpg";
import twp90_2 from "@/assets/twp90-2.jpg";
import twp90_3 from "@/assets/twp90-3.jpg";

export type Lang = "en" | "id";

export const profile = {
  name: "Ariska Febrilianti",
  location: "Jakarta, Indonesia",
  email: "arskfbr@gmail.com",
  linkedin: "https://linkedin.com/in/ariskafebrilianti",
  linkedinLabel: "linkedin.com/in/ariskafebrilianti",
  github: "https://github.com/ariskafebrilianti",
  githubLabel: "github.com/ariskafebrilianti",
  whatsapp: "https://wa.me/6281215841637",
};

/** Image order defines each project's carousel order. */
export const projectImages: Record<string, string[]> = {
  "sales-system": [e2eProject1, e2eProject2, e2eProject3],
  ecommerce: [ecommerce1, ecommerce2, ecommerce3],
  twp90: [twp90_1, twp90_2, twp90_3],
};

export type ProjectCategory = "data" | "frontend";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  stackLine: string;
  overview: string;
  problem: string;
  methodology: string[];
  objectives?: string[];
  result: string;
  stack: string[];
  demoUrl?: string;
  driveUrl?: string;
  repoUrl?: string;
  videoUrl?: string;
  docsUrl?: string;
};

export type Dictionary = {
  nav: {
    home: string;
    about: string;
    education: string;
    experience: string;
    portfolio: string;
    contact: string;
  };
  langLabel: string;
  hero: {
    heading: string;
    tagline: string;
    subTagline: string;
    ctaPortfolio: string;
    ctaContact: string;
    photoAlt: string;
  };
  labels: {
    categoryData: string;
    categoryFrontend: string;
    overview: string;
    problem: string;
    methodology: string;
    objectives: string;
    result: string;
    stack: string;
    viewDetail: string;
    hideDetail: string;
    slide: string;
    viewDemo: string;
    viewDrive: string;
    viewRepo: string;
    viewVideo: string;
    viewDocs: string;
    previewTitle: string;
    previewNote: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    text: string;
    stats: { value: string; label: string }[];
  };
  skills: {
    eyebrow: string;
    heading: string;
    description: string;
    groups: { title: string; items: string[] }[];
  };
  education: {
    eyebrow: string;
    heading: string;
    items: { degree: string; school: string; period: string; note?: string }[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    items: { role: string; company: string; period: string; points: string[] }[];
  };
  portfolio: { eyebrow: string; heading: string; description: string; projects: Project[] };
  certifications: { eyebrow: string; heading: string; items: { title: string; detail: string }[] };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    cta: string;
    mailSubject: string;
    mailBody: string;
    formNote: string;
    name: string;
    namePlaceholder: string;
    email: string;
    message: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    toast: string;
    toastDetail: string;
    whatsapp: string;
  };
  footer: { role: string };
};

export const content: Record<Lang, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      education: "Education",
      experience: "Experience",
      portfolio: "Portfolio",
      contact: "Contact",
    },
    langLabel: "EN",
    hero: {
      heading: "Ariska Febrilianti",
      tagline: "Data Analyst | Turning Raw Data into Business Decisions",
      subTagline:
        "SQL, Python, Power BI, and operations analytics — turning data into clear, decision-ready insights.",
      ctaPortfolio: "View Portfolio",
      ctaContact: "Contact Me",
      photoAlt: "Portrait cutout of Ariska Febrilianti",
    },
    labels: {
      categoryData: "Data Analytics",
      categoryFrontend: "Frontend / WebGIS",
      overview: "Overview",
      problem: "Problem & Purpose",
      methodology: "Methodology & Features",
      objectives: "Business & Analytical Objectives",
      result: "Result",
      stack: "Tech Stack",
      viewDetail: "View Details",
      hideDetail: "Hide Details",
      slide: "Slide",
      viewDemo: "React Demo",
      viewDrive: "View Drive Files",
      viewRepo: "GitHub Repository",
      viewVideo: "Video Walkthrough",
      viewDocs: "Project Documentation",
      previewTitle: "Project preview",
      previewNote:
        "Project-specific screenshots are not included yet. Use the repository, demo, or documentation links to explore the work.",
    },
    about: {
      eyebrow: "About",
      heading: "About Me",
      text: "BNSP-certified Data Analyst with hands-on experience in operations data monitoring, settlement reconciliation, supplier pricing, and logistics analysis. My portfolio work covers sales-data profiling and ETL, SQL analytics, Power BI reporting, and customer-retention analysis. I work with SQL, Python (Pandas and NumPy), PostgreSQL, MySQL, Power BI, Power Query, Excel, and Google Sheets to make data more reliable and useful for business decisions.",
      stats: [
        { value: "2,823", label: "Sales transactions analyzed" },
        { value: "21 months", label: "Macroeconomic data integrated" },
        { value: "49", label: "Fresh suppliers price-compared" },
        { value: "12–15%", label: "Logistics savings vs. market rates" },
      ],
    },
    skills: {
      eyebrow: "Skills",
      heading: "Skills & Toolkit",
      description:
        "Practical analytics skills across data preparation, querying, reporting, and business-focused analysis.",
      groups: [
        {
          title: "Analytics & Data Quality",
          items: [
            "Data Profiling",
            "Data Cleaning",
            "Validation",
            "Reconciliation",
            "Exploratory Analysis",
            "KPI Monitoring",
          ],
        },
        {
          title: "SQL & Databases",
          items: [
            "SQL",
            "PostgreSQL / Supabase",
            "MySQL",
            "JOINs",
            "CTEs",
            "Window Functions",
            "Relational Modeling",
          ],
        },
        {
          title: "Python & ETL",
          items: ["Python", "Pandas", "NumPy", "ETL Pipelines", "Jupyter Notebook", "unittest"],
        },
        {
          title: "BI & Visualization",
          items: [
            "Power BI",
            "DAX",
            "Power Query",
            "Microsoft Excel",
            "Google Sheets",
            "Streamlit",
            "Plotly",
          ],
        },
        {
          title: "Customer & Product Analytics",
          items: [
            "Sales Analytics",
            "Customer Segmentation",
            "Cohort Analysis",
            "Retention Analysis",
            "Product Metrics",
          ],
        },
      ],
    },
    education: {
      eyebrow: "Education",
      heading: "Education",
      items: [
        {
          degree: "B.Sc. Agrotechnology",
          school: "Jenderal Soedirman University (UNSOED), Purwokerto",
          period: "2023 – 2025",
        },
        {
          degree: "D3 Land Resource Planning",
          school: "Jenderal Soedirman University (UNSOED), Purwokerto",
          period: "2020 – 2023",
          note: "Focus on GIS & spatial analysis",
        },
      ],
    },
    experience: {
      eyebrow: "Experience",
      heading: "Relevant Experience",
      items: [
        {
          role: "Project Development Canvassing Fresh Intern — Operations Data & Logistics Analysis",
          company: "PT Trans Retail Indonesia (CT Corp)",
          period: "Nov 2025 – May 2026",
          points: [
            "Monitored Google Sheets dashboards for 10+ regional business units and 15 external partners, tracking customer, sales-order, supplier, and logistics data.",
            "Reconciled daily store settlement reports for Sumatra, Kalimantan, and Sulawesi against canvasser transaction data.",
            "Compiled and compared fresh-product prices from 49 suppliers; reviewed logistics quotations across inter-island routes.",
            "Contributed to vendor selection with logistics rates 12–15% below market-average comparisons.",
          ],
        },
        {
          role: "Technical Writer & System Documentation Specialist (Freelance)",
          company: "Remote",
          period: "Apr 2025 – Jun 2025",
          points: [
            "Co-authored 10 modules of system-use documentation for an enterprise Wi-Fi and networking service provider.",
            "Mapped procedures, process flows, and responsible roles to make operational instructions clearer and more consistent.",
          ],
        },
        {
          role: "Operations & Data Analytics Support Intern",
          company: "RMU Teaching Industry UNSOED",
          period: "Aug 2022 – Dec 2022",
          points: [
            "Structured distribution data for 17 regular customers, 5 grain suppliers, and 88 potential market points.",
            "Tracked rice-processing, sales, and inventory records; reconciled physical stock counts with Excel records.",
            "Built an Excel pricing simulation and supported cash-flow and financial-feasibility analysis.",
          ],
        },
      ],
    },
    portfolio: {
      eyebrow: "Portfolio",
      heading: "Selected Data Analytics Projects",
      description:
        "Three projects focused on sales data systems, credit-risk reporting, and customer retention. Expand a project for its approach and findings.",
      projects: [
        {
          id: "sales-system",
          title: "End-to-End Sales Data Management & Analytics System",
          category: "data",
          stackLine: "Python · PostgreSQL · SQL · Streamlit · React",
          repoUrl: "https://github.com/ariskafebrilianti/Sales-Data-Management-Analytics",
          demoUrl: "https://ariskafebrilianti.github.io/Sales-Data-Management-Analytics/",
          videoUrl: "https://youtu.be/4XnC_QUOfuA",
          docsUrl:
            "https://github.com/ariskafebrilianti/Sales-Data-Management-Analytics/tree/main/docs",
          overview:
            "Independent portfolio project taking retail sales data through profiling, validation, ETL, relational storage, and analysis. The source dataset contains 2,823 transactions from Jan 2023–Dec 2025: 92 customers, 109 product codes, 7 categories, 73 cities, and 19 countries.",
          problem:
            "Raw transaction data needed a structured, auditable path into analytics, with data-quality checks and source-to-target reconciliation before reporting.",
          methodology: [
            "Profiled missing values, duplicates, data types, invalid records, date consistency, and product/category mappings with Python and Pandas.",
            "Designed a PostgreSQL/Supabase schema for staging, customers, products, and transactions; implemented ETL, constraints, validation, and reconciliation.",
            "Created six SQL views for sales KPIs, monthly trends, product and customer performance, geographic analysis, and deal-size analysis.",
            "Built a local Streamlit app for transaction entry/history and analytics; the separate React demo uses browser local storage for sample data.",
            "Added unittest coverage for the Faker-based synthetic transaction generator and a GitHub Actions workflow; these tests cover the generator, not the full application.",
          ],
          result:
            "A documented end-to-end portfolio prototype connecting data quality checks, ETL, relational tables, SQL analysis, and interactive reporting. The Streamlit app runs locally; the public React demo is a standalone, read-only sample-data demonstration.",
          stack: [
            "Python",
            "Pandas",
            "PostgreSQL / Supabase",
            "SQL",
            "SQLAlchemy",
            "Streamlit",
            "Plotly",
            "React",
            "TypeScript",
            "GitHub Actions",
          ],
        },
        {
          id: "twp90",
          title: "Macroeconomic Dynamics & MSME Credit Risk (TWP90 Analytics)",
          category: "data",
          stackLine: "Excel · Power Query · MySQL · Power BI",
          driveUrl:
            "https://drive.google.com/drive/folders/1eV_psvmHXOnPlDQzC9lhZ0Ygqu_xZckZ?usp=sharing",
          overview:
            "A Power BI analytics project combining 21 months (Jul 2024–Mar 2026) of OJK P2P-lending indicators with Bank Indonesia policy-rate and BPS inflation data to monitor MSME credit-risk trends.",
          problem:
            "The indicators came from different sources and formats. The project organized them into a consistent model so changes in credit quality and macroeconomic indicators could be monitored together.",
          methodology: [
            "Cleaned and reshaped monthly OJK reports with Excel and Power Query.",
            "Transformed and joined datasets in MySQL, then developed structured views and KPI queries.",
            "Modeled the reporting layer as a Power BI star schema and created DAX measures for YTD, month-over-month, and threshold monitoring.",
          ],
          objectives: [
            "Monitor TWP90 and TKB90 trends alongside the BI Rate and inflation.",
            "Compare productive-sector and consumptive-sector financing indicators.",
            "Track sector and industry movements for potential risk signals.",
          ],
          result:
            "The analysis observed TWP90 rising from 2.49% to about 3.2% while the BI Rate fell from 6.25% to 4.75%; this is a trend comparison, not a causal finding. It also flagged a decline in productive-sector financing share from 33.36% to 16.61% and a decrease in active P2P entities from 90 to 86–88.",
          stack: ["Microsoft Excel", "Power Query", "MySQL", "Power BI", "DAX", "Star Schema"],
        },
        {
          id: "ecommerce",
          title: "E-Commerce Customer Retention Analysis",
          category: "data",
          stackLine: "Python · Pandas · NumPy · Seaborn",
          driveUrl:
            "https://drive.google.com/drive/folders/1fyzFJmTJrM7OIlAQaeKUj87xGWwvVH8X?usp=drive_link",
          overview:
            "Customer-cohort analysis of international e-commerce transactions representing more than GBP 10 million in gross sales, focused on post-purchase retention patterns.",
          problem:
            "Transaction-level activity alone does not show whether customers return over time. Cohort analysis was used to compare retention by acquisition month and identify when engagement drops.",
          methodology: [
            "Prepared transaction data with Python, Pandas, and NumPy.",
            "Assigned customers to acquisition-month cohorts and calculated Month 0–Month 12 retention.",
            "Visualized cohort behavior with Seaborn heatmaps in Google Colab.",
          ],
          result:
            "Retention peaked in Month 1 at roughly 20–38% before dropping sharply. The December 2010 cohort was the most consistent; the analysis suggested testing re-engagement or loyalty campaigns in Months 2–3.",
          stack: ["Python", "Pandas", "NumPy", "Seaborn", "Google Colab"],
        },
      ],
    },
    certifications: {
      eyebrow: "Certifications",
      heading: "Data & Professional Certifications",
      items: [
        { title: "BNSP Data Analyst Competency Certificate", detail: "8 competency units" },
        { title: "Data Analytics & Business Metrics Series", detail: "MySkill" },
        { title: "Advanced Excel Series", detail: "MySkill" },
        {
          title: "KEMNAKER RI Graduate Internship Certificate",
          detail: "Excellent performance rating",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      heading: "Let's Connect",
      description:
        "Open to Data Analyst roles, analytics projects, and interactive dashboard development.",
      cta: "Let's Collaborate",
      mailSubject: "Let's Collaborate",
      mailBody: "Hi Ariska,",
      formNote: "Prefer a form? Send a message here instead.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      message: "Message",
      messagePlaceholder: "Write your message…",
      send: "Send Message",
      sending: "Sending…",
      toast: "Thank you! Your message has been noted.",
      toastDetail: "I'll reply to your email shortly — or reach me directly at",
      whatsapp: "Chat via WhatsApp",
    },
    footer: { role: "Data Analyst · Jakarta, Indonesia" },
  },

  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      education: "Pendidikan",
      experience: "Pengalaman",
      portfolio: "Portofolio",
      contact: "Kontak",
    },
    langLabel: "IND",
    hero: {
      heading: "Ariska Febrilianti",
      tagline: "Data Analyst | Mengubah Data Menjadi Keputusan Bisnis",
      subTagline:
        "SQL, Python, Power BI, dan analisis operasional untuk mengubah data menjadi insight yang jelas dan siap digunakan.",
      ctaPortfolio: "Lihat Portofolio",
      ctaContact: "Hubungi Saya",
      photoAlt: "Foto potret Ariska Febrilianti",
    },
    labels: {
      categoryData: "Data Analytics",
      categoryFrontend: "Frontend / WebGIS",
      overview: "Ringkasan",
      problem: "Masalah & Tujuan",
      methodology: "Metodologi & Implementasi",
      objectives: "Tujuan Analitis",
      result: "Hasil",
      stack: "Tech Stack",
      viewDetail: "Lihat Detail",
      hideDetail: "Tutup Detail",
      slide: "Slide",
      viewDemo: "Demo React",
      viewDrive: "Lihat Berkas Drive",
      viewRepo: "Repositori GitHub",
      viewVideo: "Video Demo",
      viewDocs: "Dokumentasi Proyek",
      previewTitle: "Pratinjau proyek",
      previewNote:
        "Screenshot khusus proyek ini belum ditampilkan. Buka repositori, demo, atau dokumentasi untuk melihat detail proyek.",
    },
    about: {
      eyebrow: "Tentang",
      heading: "Tentang Saya",
      text: "Data Analyst bersertifikasi BNSP dengan pengalaman langsung dalam pemantauan data operasional, rekonsiliasi settlement, perbandingan harga pemasok, dan analisis logistik. Proyek portofolio saya mencakup profiling dan ETL data penjualan, analisis SQL, pelaporan Power BI, serta analisis retensi pelanggan. Saya menggunakan SQL, Python (Pandas dan NumPy), PostgreSQL, MySQL, Power BI, Power Query, Excel, dan Google Sheets untuk membuat data lebih andal dan berguna dalam pengambilan keputusan bisnis.",
      stats: [
        { value: "2.823", label: "Transaksi penjualan dianalisis" },
        { value: "21 bulan", label: "Data makroekonomi diintegrasikan" },
        { value: "49", label: "Pemasok produk segar dibandingkan" },
        { value: "12–15%", label: "Penghematan logistik vs. harga pasar" },
      ],
    },
    skills: {
      eyebrow: "Keahlian",
      heading: "Keahlian & Toolkit",
      description:
        "Kemampuan analitik praktis dari persiapan dan validasi data hingga query, pelaporan, dan analisis bisnis.",
      groups: [
        {
          title: "Analitik & Kualitas Data",
          items: [
            "Data Profiling",
            "Data Cleaning",
            "Validasi",
            "Rekonsiliasi",
            "Exploratory Analysis",
            "Pemantauan KPI",
          ],
        },
        {
          title: "SQL & Database",
          items: [
            "SQL",
            "PostgreSQL / Supabase",
            "MySQL",
            "JOIN",
            "CTE",
            "Window Functions",
            "Relational Modeling",
          ],
        },
        {
          title: "Python & ETL",
          items: ["Python", "Pandas", "NumPy", "ETL Pipeline", "Jupyter Notebook", "unittest"],
        },
        {
          title: "BI & Visualisasi",
          items: [
            "Power BI",
            "DAX",
            "Power Query",
            "Microsoft Excel",
            "Google Sheets",
            "Streamlit",
            "Plotly",
          ],
        },
        {
          title: "Analitik Pelanggan & Produk",
          items: [
            "Sales Analytics",
            "Customer Segmentation",
            "Cohort Analysis",
            "Retention Analysis",
            "Product Metrics",
          ],
        },
      ],
    },
    education: {
      eyebrow: "Pendidikan",
      heading: "Pendidikan",
      items: [
        {
          degree: "S1 Agroteknologi",
          school: "Universitas Jenderal Soedirman (UNSOED), Purwokerto",
          period: "2023 – 2025",
        },
        {
          degree: "D3 Perencanaan Sumberdaya Lahan",
          school: "Universitas Jenderal Soedirman (UNSOED), Purwokerto",
          period: "2020 – 2023",
          note: "Fokus SIG/GIS & analisis spasial",
        },
      ],
    },
    experience: {
      eyebrow: "Pengalaman",
      heading: "Pengalaman Relevan",
      items: [
        {
          role: "Project Development Canvassing Fresh Intern — Analisis Data Operasional & Logistik",
          company: "PT Trans Retail Indonesia (CT Corp)",
          period: "Nov 2025 – Mei 2026",
          points: [
            "Memantau dashboard Google Sheets untuk 10+ unit bisnis regional dan 15 mitra eksternal, mencakup data pelanggan, pesanan, pemasok, dan logistik.",
            "Merekonsiliasi laporan settlement harian toko di Sumatra, Kalimantan, dan Sulawesi dengan data transaksi canvasser.",
            "Mengompilasi dan membandingkan harga produk segar dari 49 pemasok serta meninjau penawaran logistik antarpulau.",
            "Berkontribusi pada pemilihan vendor dengan tarif logistik 12–15% di bawah pembanding harga pasar.",
          ],
        },
        {
          role: "Technical Writer & System Documentation Specialist (Freelance)",
          company: "Remote",
          period: "Apr 2025 – Jun 2025",
          points: [
            "Menulis bersama 10 modul dokumentasi penggunaan sistem untuk penyedia layanan Wi-Fi enterprise dan jaringan.",
            "Memetakan prosedur, alur proses, dan penanggung jawab untuk memperjelas serta menyeragamkan instruksi operasional.",
          ],
        },
        {
          role: "Operations & Data Analytics Support Intern",
          company: "RMU Teaching Industry UNSOED",
          period: "Agu 2022 – Des 2022",
          points: [
            "Menyusun data distribusi untuk 17 pelanggan reguler, 5 pemasok gabah, dan 88 titik pasar potensial.",
            "Mencatat proses pengolahan, penjualan, dan persediaan; mencocokkan stok fisik dengan catatan Excel.",
            "Membuat simulasi harga berbasis Excel serta mendukung analisis arus kas dan kelayakan finansial.",
          ],
        },
      ],
    },
    portfolio: {
      eyebrow: "Portofolio",
      heading: "Pilihan Proyek Data Analytics",
      description:
        "Tiga proyek yang berfokus pada sistem data penjualan, pelaporan risiko kredit, dan retensi pelanggan. Buka detail proyek untuk melihat pendekatan dan temuannya.",
      projects: [
        {
          id: "sales-system",
          title: "End-to-End Sales Data Management & Analytics System",
          category: "data",
          stackLine: "Python · PostgreSQL · SQL · Streamlit · React",
          repoUrl: "https://github.com/ariskafebrilianti/Sales-Data-Management-Analytics",
          demoUrl: "https://ariskafebrilianti.github.io/Sales-Data-Management-Analytics/",
          videoUrl: "https://youtu.be/4XnC_QUOfuA",
          docsUrl:
            "https://github.com/ariskafebrilianti/Sales-Data-Management-Analytics/tree/main/docs",
          overview:
            "Proyek portofolio independen yang mengolah data penjualan ritel dari profiling, validasi, ETL, penyimpanan relasional, hingga analisis. Dataset sumber berisi 2.823 transaksi periode Jan 2023–Des 2025: 92 pelanggan, 109 kode produk, 7 kategori, 73 kota, dan 19 negara.",
          problem:
            "Data transaksi mentah memerlukan alur yang terstruktur dan dapat ditelusuri menuju analitik, termasuk pemeriksaan kualitas data dan rekonsiliasi sebelum pelaporan.",
          methodology: [
            "Memprofilkan nilai kosong, duplikasi, tipe data, catatan tidak valid, konsistensi tanggal, serta pemetaan produk/kategori dengan Python dan Pandas.",
            "Merancang skema PostgreSQL/Supabase untuk staging, pelanggan, produk, dan transaksi; menerapkan ETL, constraint, validasi, dan rekonsiliasi.",
            "Membuat enam SQL view untuk KPI penjualan, tren bulanan, performa produk dan pelanggan, analisis geografis, serta deal size.",
            "Membangun aplikasi Streamlit lokal untuk input/riwayat transaksi dan analitik; demo React terpisah memakai local storage browser untuk data contoh.",
            "Menambahkan unittest untuk generator transaksi sintetis berbasis Faker dan workflow GitHub Actions; pengujian ini mencakup generator, bukan seluruh aplikasi.",
          ],
          result:
            "Prototipe portofolio end-to-end yang terdokumentasi, menghubungkan pemeriksaan kualitas data, ETL, tabel relasional, analisis SQL, dan pelaporan interaktif. Aplikasi Streamlit berjalan lokal; demo React publik adalah demonstrasi mandiri berbasis data contoh dan bersifat read-only.",
          stack: [
            "Python",
            "Pandas",
            "PostgreSQL / Supabase",
            "SQL",
            "SQLAlchemy",
            "Streamlit",
            "Plotly",
            "React",
            "TypeScript",
            "GitHub Actions",
          ],
        },
        {
          id: "twp90",
          title: "Macroeconomic Dynamics & MSME Credit Risk (TWP90 Analytics)",
          category: "data",
          stackLine: "Excel · Power Query · MySQL · Power BI",
          driveUrl:
            "https://drive.google.com/drive/folders/1eV_psvmHXOnPlDQzC9lhZ0Ygqu_xZckZ?usp=sharing",
          overview:
            "Proyek analitik Power BI yang menggabungkan 21 bulan data indikator P2P lending OJK (Jul 2024–Mar 2026) dengan BI Rate dan inflasi BPS untuk memantau tren risiko kredit UMKM.",
          problem:
            "Indikator berasal dari sumber dan format berbeda. Proyek ini menyusunnya ke dalam model yang konsisten agar perubahan kualitas kredit dan indikator makroekonomi dapat dipantau bersama.",
          methodology: [
            "Membersihkan dan mengubah struktur laporan bulanan OJK menggunakan Excel dan Power Query.",
            "Mentransformasi dan menggabungkan dataset di MySQL, lalu membuat view dan query KPI terstruktur.",
            "Menyusun model star schema di Power BI dan membuat measure DAX untuk pemantauan YTD, month-over-month, dan ambang batas.",
          ],
          objectives: [
            "Memantau tren TWP90 dan TKB90 bersama BI Rate dan inflasi.",
            "Membandingkan indikator pembiayaan sektor produktif dan konsumtif.",
            "Melacak pergerakan sektor dan industri sebagai sinyal risiko potensial.",
          ],
          result:
            "Analisis mengamati kenaikan TWP90 dari 2,49% menjadi sekitar 3,2% saat BI Rate turun dari 6,25% ke 4,75%; ini merupakan perbandingan tren, bukan kesimpulan sebab-akibat. Analisis juga menandai penurunan porsi pembiayaan produktif dari 33,36% ke 16,61% dan jumlah entitas P2P aktif dari 90 menjadi 86–88.",
          stack: ["Microsoft Excel", "Power Query", "MySQL", "Power BI", "DAX", "Star Schema"],
        },
        {
          id: "ecommerce",
          title: "E-Commerce Customer Retention Analysis",
          category: "data",
          stackLine: "Python · Pandas · NumPy · Seaborn",
          driveUrl:
            "https://drive.google.com/drive/folders/1fyzFJmTJrM7OIlAQaeKUj87xGWwvVH8X?usp=drive_link",
          overview:
            "Analisis cohort pelanggan dari transaksi e-commerce internasional dengan gross sales lebih dari GBP 10 juta, berfokus pada pola retensi setelah pembelian.",
          problem:
            "Aktivitas transaksi saja belum menunjukkan apakah pelanggan kembali dari waktu ke waktu. Analisis cohort digunakan untuk membandingkan retensi berdasarkan bulan akuisisi dan melihat kapan keterlibatan pelanggan menurun.",
          methodology: [
            "Menyiapkan data transaksi dengan Python, Pandas, dan NumPy.",
            "Mengelompokkan pelanggan berdasarkan bulan akuisisi dan menghitung retensi Month 0–Month 12.",
            "Memvisualisasikan perilaku cohort dengan heatmap Seaborn di Google Colab.",
          ],
          result:
            "Retensi mencapai puncak sekitar 20–38% pada Month 1 sebelum turun tajam. Cohort Desember 2010 paling konsisten; analisis menyarankan uji kampanye re-engagement atau loyalitas pada Month 2–3.",
          stack: ["Python", "Pandas", "NumPy", "Seaborn", "Google Colab"],
        },
      ],
    },
    certifications: {
      eyebrow: "Sertifikasi",
      heading: "Sertifikasi Data & Profesional",
      items: [
        { title: "Sertifikat Kompetensi Data Analyst BNSP", detail: "8 unit kompetensi" },
        { title: "Data Analytics & Business Metrics Series", detail: "MySkill" },
        { title: "Advanced Excel Series", detail: "MySkill" },
        {
          title: "Sertifikat Pemagangan Lulusan Perguruan Tinggi KEMNAKER RI",
          detail: "Predikat kinerja Excellent",
        },
      ],
    },
    contact: {
      eyebrow: "Kontak",
      heading: "Mari Terhubung",
      description:
        "Terbuka untuk peran Data Analyst, proyek analitik, maupun pengembangan dashboard interaktif.",
      cta: "Mari Berkolaborasi",
      mailSubject: "Mari Berkolaborasi",
      mailBody: "Hai Ariska,",
      formNote: "Lebih suka lewat formulir? Kirim pesan di sini.",
      name: "Nama",
      namePlaceholder: "Nama Anda",
      email: "Email",
      message: "Pesan",
      messagePlaceholder: "Tulis pesan Anda…",
      send: "Kirim Pesan",
      sending: "Mengirim…",
      toast: "Terima kasih! Pesan Anda sudah tercatat.",
      toastDetail: "Saya akan membalas ke email Anda secepatnya — atau hubungi langsung di",
      whatsapp: "Chat via WhatsApp",
    },
    footer: { role: "Data Analyst · Jakarta, Indonesia" },
  },
};
