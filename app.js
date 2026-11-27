"use strict";

(() => {
  /* =========================================================
   * KONFIGURASI TOKO & DATA DEMO (MUDAH DIEDIT)
   * ========================================================= */
  const STORE_CONFIG = {
    brandName: "SUNTI_DAPU - Dapur Warisan Aceh",
    whatsappNumber: "6281269004821",
    freeShippingThreshold: 250000,
    cartStorageKey: "sunti_dapu_cart_v1",
  };

  const FALLBACK_SVG =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">' +
        '<rect width="800" height="600" fill="#214B3B"/>' +
        '<path d="M400 90L610 300L400 510L190 300Z" fill="none" stroke="#D99A2B" stroke-width="4" opacity="0.5"/>' +
        '<path d="M400 155L545 300L400 445L255 300Z" fill="none" stroke="#F7F1E6" stroke-width="2" opacity="0.4"/>' +
        '<text x="400" y="292" text-anchor="middle" fill="#F7F1E6" font-family="Georgia,serif" font-size="38" font-weight="bold">SUNTI_DAPU</text>' +
        '<text x="400" y="335" text-anchor="middle" fill="#E9BA5D" font-family="sans-serif" font-size="20" letter-spacing="4">DAPUR WARISAN ACEH</text>' +
        "</svg>",
    );

  const CATEGORIES = [
    "Semua",
    "Asam Sunti",
    "Keumamah",
    "Sambal Aceh",
    "Bumbu Tradisional",
    "Paket Oleh-Oleh",
  ];

  const PRODUCTS = [
    {
      id: "asam-sunti-original",
      name: "Asam Sunti Pilihan Dapur Pidie",
      category: "Asam Sunti",
      price: 38000,
      originalPrice: null,
      weight: "250 g",
      spiceLevel: "tidak-pedas",
      spiceLabel: "Asam Gurih Alami",
      rating: 4.9,
      sold: 640,
      badge: "Terlaris",
      shelfLife: "12 bulan suhu sejuk",
      featuredRank: 1,
      image:
        "https://images.unsplash.com/photo-1757802261994-3c31584daafd?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Belimbing wuluh pilihan dijemur alami 14 hari dengan garam laut Aceh. Kunci kelezatan gulai, asam keueng, dan tumisan.",
      description:
        "Dipanen dari kebun belimbing wuluh di Pidie lalu melalui proses penggaraman dan penjemuran matahari bertahap hingga bertekstur lembut, berwarna cokelat keemasan, dan kaya rasa umami asam yang tidak menusuk.",
      ingredients: [
        "Belimbing wuluh segar pilihan",
        "Garam laut alami pesisir Aceh",
      ],
      storage:
        "Simpan dalam wadah tertutup rapat di suhu ruang kering atau lemari es agar warna dan aroma tetap segar.",
    },
    {
      id: "asam-sunti-halus",
      name: "Asam Sunti Giling Siap Masak",
      category: "Asam Sunti",
      price: 42000,
      originalPrice: null,
      weight: "200 g",
      spiceLevel: "tidak-pedas",
      spiceLabel: "Asam Gurih Alami",
      rating: 4.9,
      sold: 410,
      badge: "Praktis",
      shelfLife: "6 bulan dalam kulkas",
      featuredRank: 4,
      image:
        "https://images.unsplash.com/photo-1621318551436-68573392fd5c?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Pasta asam sunti halus dalam jar kaca steril. Tinggal sendok untuk kuah asam keueng dan sambal dalam hitungan menit.",
      description:
        "Dirancang khusus bagi keluarga modern dan perantau yang ingin memasak masakan Aceh tanpa repot mengulek. Tekstur lembut merata dengan cita rasa autentik tanpa bahan pengawet.",
      ingredients: [
        "Asam sunti matang pilihan 98%",
        "Garam laut alami",
        "Minyak nabati murni sebagai segel permukaan",
      ],
      storage:
        "Gunakan sendok bersih dan kering setiap kali mengambil. Simpan di kulkas setelah segel dibuka.",
    },
    {
      id: "keumamah-suwir-pedas",
      name: "Keumamah Ikan Kayu Suwir Pedas",
      category: "Keumamah",
      price: 55000,
      originalPrice: null,
      weight: "200 g",
      spiceLevel: "pedas",
      spiceLabel: "Pedas Mantap",
      rating: 5.0,
      sold: 590,
      badge: "Favorit Perantau",
      shelfLife: "3 bulan vakum / 3 minggu terbuka",
      featuredRank: 2,
      image:
        "https://images.unsplash.com/photo-1761314036779-84078bec535c?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Ikan tongkol asap khas Aceh disuwir halus dan ditumis bersama cabai hijau, asam sunti, serta daun temurui wangi.",
      description:
        "Lauk siap santap legendaris dari dapur Aceh. Gurih khas ikan kayu berpadu harum daun kari (temurui), cabai rawit, dan asam sunti—sempurna disantap hangat dengan nasi putih pulen.",
      ingredients: [
        "Ikan tongkol asap (keumamah)",
        "Asam sunti",
        "Cabai merah & cabai hijau keriting",
        "Bawang merah & bawang putih",
        "Daun temurui (daun kari)",
        "Garam & minyak kelapa",
      ],
      storage:
        "Aman dibawa perjalanan jauh. Hangatkan 2 menit di teflon atau microwave sebelum disajikan.",
    },
    {
      id: "keumamah-utuh-asap",
      name: "Keumamah Tongkol Asap Utuh Vakum",
      category: "Keumamah",
      price: 64000,
      originalPrice: null,
      weight: "300 g",
      spiceLevel: "tidak-pedas",
      spiceLabel: "Gurih Asap Alami",
      rating: 4.8,
      sold: 280,
      badge: "Warisan",
      shelfLife: "6 bulan kemasan vakum",
      featuredRank: 6,
      image:
        "https://images.unsplash.com/photo-1663861622943-d21bb13f414f?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Potongan keumamah ikan tongkol kering-asap tradisional untuk dimasak tumis keumamah atau gulai di rumah.",
      description:
        "Diolah dari ikan tongkol segar pilihan yang direbus, dijemur di bawah matahari Aceh, lalu diasapi perlahan. Dikemas vakum higienis tanpa bau menyengat dan siap diolah sesuai resep keluarga.",
      ingredients: ["100% ikan tongkol laut segar", "Garam laut secukupnya"],
      storage:
        "Rendam air hangat 10 menit sebelum disuwir dan dimasak. Simpan sisa vakum di chiller.",
    },
    {
      id: "sambal-asam-udeung",
      name: "Sambal Asam Udeung (Sambal Ganja)",
      category: "Sambal Aceh",
      price: 45000,
      originalPrice: null,
      weight: "180 g",
      spiceLevel: "pedas",
      spiceLabel: "Pedas Segar",
      rating: 4.9,
      sold: 520,
      badge: "Terlaris",
      shelfLife: "2 bulan kulkas / 14 hari suhu ruang",
      featuredRank: 3,
      image:
        "https://images.unsplash.com/photo-1698557048177-a460bb415177?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Sambal udang rebus khas Aceh berpadu belimbing wuluh, serai muda, daun jeruk, dan cabai rawit yang bikin nagih.",
      description:
        'Dijuluki "sambal ganja" karena sensasi segar, pedas, dan gurih udangnya membuat siapa saja ingin tambah nasi terus. Diracik tanpa MSG buatan dengan pasteurisasi lembut agar aman kirim luar kota.',
      ingredients: [
        "Udang segar kupas",
        "Belimbing wuluh & asam sunti",
        "Cabai rawit merah",
        "Bawang merah",
        "Serai muda & daun jeruk purut",
        "Minyak nabati & garam",
      ],
      storage:
        "Segera simpan di lemari es setelah dibuka. Nikmat disantap bersama ayam tangkap, ikan bakar, atau nasi hangat.",
    },
    {
      id: "sambal-kecombrang-teri",
      name: "Sambal Teri Medan & Kecombrang Aceh",
      category: "Sambal Aceh",
      price: 48000,
      originalPrice: null,
      weight: "200 g",
      spiceLevel: "sedang",
      spiceLabel: "Pedas Sedang",
      rating: 4.8,
      sold: 335,
      badge: "Aromatik",
      shelfLife: "3 bulan kulkas / 30 hari suhu ruang",
      featuredRank: 7,
      image:
        "https://images.unsplash.com/photo-1638324396229-43d56a415ef3?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Perpaduan renyah ikan teri pilihan, irisan bunga kecombrang segar, dan sambal cabai merah matang sempurna.",
      description:
        "Harum floral khas bunga kecombrang (kala) berpadu gurih teri berkualitas tinggi dalam balutan minyak sambal rempah. Cocok untuk bekal kantor, perjalanan, atau pendamping sayur bening.",
      ingredients: [
        "Ikan teri medan goreng kering",
        "Bunga kecombrang segar",
        "Cabai merah keriting & rawit",
        "Bawang merah & putih",
        "Asam sunti",
        "Gula aren & garam",
      ],
      storage:
        "Tutup rapat jar setelah digunakan. Dapat disimpan hingga 3 bulan di dalam kulkas.",
    },
    {
      id: "bumbu-kuah-pliek-u",
      name: "Bumbu Kuah Pliek U Rempah Asli",
      category: "Bumbu Tradisional",
      price: 34000,
      originalPrice: null,
      weight: "150 g",
      spiceLevel: "sedang",
      spiceLabel: "Gurih Rempah",
      rating: 4.9,
      sold: 265,
      badge: "Autentik",
      shelfLife: "4 bulan kulkas",
      featuredRank: 8,
      image:
        "https://images.unsplash.com/photo-1666818398897-381dd5eb9139?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Racikan bumbu kuah pliek u (patarana) lengkap dengan kelapa fermentasi sangrai, ketumbar, kunyit, dan asam sunti.",
      description:
        "Menghadirkan hidangan sayur kebanggaan Aceh untuk 5–6 porsi dalam satu kemasan. Cukup tambahkan santan, sayuran lokal seperti daun melinjo, kacang panjang, dan nangka muda.",
      ingredients: [
        "Pliek u (patarana) sangrai",
        "Asam sunti",
        "Ketumbar & jintan sangrai",
        "Kunyit tua",
        "Serai, daun jeruk & daun temurui",
        "Bawang merah, bawang putih & cabai",
      ],
      storage:
        "Simpan di chiller atau freezer untuk daya tahan hingga 6 bulan.",
    },
    {
      id: "bumbu-kari-aceh",
      name: "Bumbu Kari Aceh & Daun Temurui",
      category: "Bumbu Tradisional",
      price: 36000,
      originalPrice: null,
      weight: "150 g",
      spiceLevel: "sedang",
      spiceLabel: "Pedas Hangat",
      rating: 4.9,
      sold: 390,
      badge: "Siap Masak",
      shelfLife: "4 bulan kulkas",
      featuredRank: 5,
      image:
        "https://images.unsplash.com/photo-1580116270858-8a0d62b15426?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Bumbu kari kental khas Aceh dengan kapulaga, bunga lawang, kayu manis, kelapa gongseng, dan daun temurui utuh.",
      description:
        "Cocok untuk olahan daging sapi, ayam kampung, kambing, hingga kuah beulangong rumahan. Rempah disangrai perlahan agar aromanya kaya dan warna kuah merah keemasan alami.",
      ingredients: [
        "Kelapa gongseng halus (u neulheu)",
        "Kapulaga, cengkeh, bunga lawang & kayu manis",
        "Ketumbar & kunyit",
        "Cabai kering giling",
        "Daun temurui kering",
        "Bawang merah & jahe",
      ],
      storage:
        "Cukup untuk 1 kg daging atau ayam. Simpan di tempat sejuk atau kulkas.",
    },
    {
      id: "paket-rantau-aceh",
      name: "Paket Rantau Rindu Kampung",
      category: "Paket Oleh-Oleh",
      price: 168000,
      originalPrice: 189000,
      weight: "830 g (Isi 4)",
      spiceLevel: "pedas",
      spiceLabel: "Variasi Lengkap",
      rating: 5.0,
      sold: 470,
      badge: "Hemat Rp 21rb",
      shelfLife: "Tahan kirim seluruh Indonesia",
      featuredRank: 1,
      isBundle: true,
      bundleSubtitle: "Stok favorit anak rantau & keluarga muda",
      bundleItems: [
        "1x Asam Sunti Pilihan Pidie (250g)",
        "1x Keumamah Ikan Kayu Suwir Pedas (200g)",
        "1x Sambal Asam Udeung / Sambal Ganja (180g)",
        "1x Bumbu Kari Aceh & Daun Temurui (150g)",
      ],
      image:
        "https://images.unsplash.com/photo-1697294872375-9942fd94d2a7?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Paket lengkap 4 produk paling dicari SUNTI_DAPU untuk melepas rindu masakan ibu di perantauan.",
      description:
        "Kombinasi lengkap lauk siap santap dan bumbu dasar dapur Aceh dalam satu boks kraft elegan bertali rami. Bonus kartu resep cetak dan kartu ucapan personal.",
      ingredients: [
        "Asam Sunti Pilihan 250g",
        "Keumamah Suwir Pedas 200g",
        "Sambal Asam Udeung 180g",
        "Bumbu Kari Aceh 150g",
        "Boks Kraft Pinto Aceh + Kartu Resep",
      ],
      storage: "Segera simpan sambal dan bumbu di kulkas setelah paket tiba.",
    },
    {
      id: "paket-hampers-pinto",
      name: "Hampers Eksklusif Pinto Aceh",
      category: "Paket Oleh-Oleh",
      price: 245000,
      originalPrice: 279000,
      weight: "1,1 kg (Isi 5)",
      spiceLevel: "sedang",
      spiceLabel: "Koleksi Kurasi",
      rating: 5.0,
      sold: 315,
      badge: "Edisi Hadiah",
      shelfLife: "Kemasan gift box premium",
      featuredRank: 2,
      isBundle: true,
      bundleSubtitle: "Elegan untuk relasi, orang tua & hari raya",
      bundleItems: [
        "1x Asam Sunti Giling Jar Kaca (200g)",
        "1x Keumamah Ikan Kayu Suwir Pedas (200g)",
        "1x Sambal Asam Udeung (180g)",
        "1x Sambal Teri Medan & Kecombrang (200g)",
        "1x Bumbu Kuah Pliek U + Hardbox & Pita Emas",
      ],
      image:
        "https://images.unsplash.com/photo-1764950979710-bc1882ded48a?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Bingkisan premium 5 sajian signature SUNTI_DAPU dalam hardbox hijau hutan beraksen emas dan kartu ucapan.",
      description:
        "Hadiah kuliner berkelas yang merepresentasikan keramahan dan kekayaan rasa Tanah Rencong. Dilengkapi booklet kisah rempah Aceh dan pengamanan ekstra untuk kirim luar kota.",
      ingredients: [
        "Asam Sunti Giling 200g",
        "Keumamah Suwir 200g",
        "Sambal Asam Udeung 180g",
        "Sambal Teri Kecombrang 200g",
        "Bumbu Kuah Pliek U 150g",
        "Hardbox Eksklusif & Kartu Ucapan",
      ],
      storage:
        "Simpan di tempat sejuk sebelum diberikan; masukkan kulkas setelah segel jar dibuka.",
    },
    {
      id: "paket-dapur-ibu",
      name: "Paket Dapur Lengkap Ibu Aceh",
      category: "Paket Oleh-Oleh",
      price: 98000,
      originalPrice: 110000,
      weight: "550 g (Isi 3)",
      spiceLevel: "sedang",
      spiceLabel: "Bumbu Dasar",
      rating: 4.9,
      sold: 295,
      badge: "Hemat Rp 12rb",
      shelfLife: "4–12 bulan penyimpanan sejuk",
      featuredRank: 3,
      isBundle: true,
      bundleSubtitle: "Esensial untuk eksplorasi resep Aceh di rumah",
      bundleItems: [
        "1x Asam Sunti Pilihan Pidie (250g)",
        "1x Bumbu Kuah Pliek U Rempah Asli (150g)",
        "1x Bumbu Kari Aceh & Daun Temurui (150g)",
      ],
      image:
        "https://images.unsplash.com/photo-1693680502445-2406da5a72e1?auto=format&fit=crop&w=900&q=80",
      shortDesc:
        "Tiga bumbu fondasi dapur Aceh untuk memasak asam keueng, kuah pliek u, dan kari rempah kapan saja.",
      description:
        "Pilihan ideal bagi pecinta kuliner Nusantara yang ingin mencoba memasak hidangan khas Aceh secara autentik dari rumah tanpa repot mencari bahan langka.",
      ingredients: [
        "Asam Sunti Pilihan 250g",
        "Bumbu Kuah Pliek U 150g",
        "Bumbu Kari Aceh 150g",
        "Kartu Panduan 3 Resep Aceh",
      ],
      storage:
        "Simpan bumbu basah di kulkas dan asam sunti di wadah kering tertutup.",
    },
  ];

  const FLAVORS = [
    {
      id: "asam-sunti",
      tabLabel: "Asam Sunti",
      title: "Asam Sunti — Emas Gelap Dapur Aceh",
      origin: "Pidie & Aceh Besar",
      categoryFilter: "Asam Sunti",
      image:
        "https://images.unsplash.com/photo-1757802261994-3c31584daafd?auto=format&fit=crop&w=900&q=80",
      tags: ["Asam Lembut", "Umami Alami", "Fermentasi Matahari"],
      summary:
        "Terbuat dari belimbing wuluh muda yang dijemur dan digarami berulang selama 10–14 hari hingga menyusut, liat, dan cokelat gelap. Tidak seperti cuka atau jeruk nipis, asam sunti memberi keasaman bulat yang menyatu dalam kuah rempah.",
      usage:
        "Wajib hadir dalam Kuah Asam Keueng, Tumis Keumamah, Masam Jing, hingga Sambal Ganja khas Aceh.",
    },
    {
      id: "keumamah",
      tabLabel: "Keumamah",
      title: "Keumamah — Ikan Kayu Warisan Sejarah",
      origin: "Pesisir Banda Aceh & Sabang",
      categoryFilter: "Keumamah",
      image:
        "https://images.unsplash.com/photo-1761314036779-84078bec535c?auto=format&fit=crop&w=900&q=80",
      tags: ["Gurih Asap", "Tinggi Protein", "Tahan Lama"],
      summary:
        "Ikan tongkol atau cakalang yang direbus, dijemur, lalu diasapi perlahan hingga kering menyerupai serat kayu. Secara historis menjadi bekal logistik para pejuang Aceh karena kaya gizi dan sanggup bertahan berbulan-bulan.",
      usage:
        "Disuwir atau diiris tipis lalu ditumis bersama cabai hijau, bawang merah, asam sunti, dan daun temurui.",
    },
    {
      id: "pliek-u",
      tabLabel: "Pliek U",
      title: "Pliek U (Patarana) — Gurih Kelapa Fermentasi",
      origin: "Tradisi Pertanian Aceh",
      categoryFilter: "Bumbu Tradisional",
      image:
        "https://images.unsplash.com/photo-1666818398897-381dd5eb9139?auto=format&fit=crop&w=900&q=80",
      tags: ["Gurih Mendalam", "Kaya Aroma", "Filosofi Kebersamaan"],
      summary:
        "Ampas kelapa tua hasil perasan minyak tradisional yang difermentasi dan dijemur hingga harum khas. Menjadi simbol kekerabatan masyarakat Aceh karena biasanya dimasak dalam kuali besar untuk disantap bersama.",
      usage:
        "Bahan utama sayur tradisional Kuah Pliek U dan pelengkap bumbu urap serta gulai khas daerah.",
    },
    {
      id: "temurui",
      tabLabel: "Daun Temurui & Rempah",
      title: "Daun Temurui & Rempah Jalur Sutra",
      origin: "Jejak Perniagaan Rempah Aceh",
      categoryFilter: "Bumbu Tradisional",
      image:
        "https://images.unsplash.com/photo-1621318551436-68573392fd5c?auto=format&fit=crop&w=900&q=80",
      tags: ["Harum Kari Segar", "Hangat", "Berlapis Rasa"],
      summary:
        "Posisi Aceh di gerbang jalur rempah mempertemukan cita rasa Melayu, India, dan Arab. Daun temurui (daun kari), kapulaga, bunga lawang, ketumbar sangrai, dan kelapa gongseng menciptakan profil aroma hangat yang tak tergantikan.",
      usage:
        "Menjadi jiwa pada Kari Aceh, Kuah Beulangong, Ayam Tangkap, dan tumisan keumamah.",
    },
  ];

  const RECIPES = [
    {
      id: "resep-tumis-keumamah",
      title: "Tumis Keumamah Asam Sunti",
      time: "25 Menit",
      difficulty: "Mudah",
      servings: "4 Porsi",
      image:
        "https://images.unsplash.com/photo-1761314036779-84078bec535c?auto=format&fit=crop&w=900&q=80",
      excerpt:
        "Gurih ikan kayu berpadu pedas cabai hijau, harum daun temurui, dan asam sunti yang menggugah selera.",
      linkedProducts: ["keumamah-utuh-asap", "asam-sunti-original"],
      ingredients: [
        "300 g Keumamah Tongkol Asap Utuh SUNTI_DAPU (rendam air hangat & suwir)",
        "6 butir Asam Sunti Pilihan Pidie (haluskan)",
        "8 siung bawang merah & 4 siung bawang putih",
        "10 buah cabai hijau keriting (iris serong) & 6 cabai rawit",
        "2 tangkai daun temurui (daun kari), 1 batang serai memarkan",
        "100 ml air, garam dan minyak kelapa secukupnya",
      ],
      steps: [
        "Haluskan bawang merah, bawang putih, cabai rawit, dan asam sunti hingga lembut.",
        "Panaskan minyak kelapa, tumis daun temurui dan serai hingga harum menguar.",
        "Masukkan bumbu halus dan irisan cabai hijau, masak dengan api sedang hingga matang dan berminyak.",
        "Masukkan suwiran keumamah, aduk rata lalu tuang sedikit air agar bumbu meresap sempurna.",
        "Masak 8–10 menit hingga kuah menyusut dan bumbu membalut ikan. Sajikan bersama nasi putih hangat.",
      ],
    },
    {
      id: "resep-asam-keueng",
      title: "Kuah Asam Keueng Ikan Tongkol",
      time: "30 Menit",
      difficulty: "Mudah",
      servings: "4 Porsi",
      image:
        "https://images.unsplash.com/photo-1663861622943-d21bb13f414f?auto=format&fit=crop&w=900&q=80",
      excerpt:
        "Kuah kuning asam-pedas tanpa santan yang menyegarkan, menjadi sajian harian favorit keluarga Aceh.",
      linkedProducts: ["asam-sunti-halus"],
      ingredients: [
        "500 g ikan tongkol atau kakap segar, potong dan lumuri jeruk nipis",
        "2 sdm Asam Sunti Giling SUNTI_DAPU",
        "6 siung bawang merah, 3 siung bawang putih, 2 ruas kunyit",
        "8 buah cabai merah keriting & 1 sdt ketumbar sangrai",
        "5 buah cabai hijau utuh, 1 batang serai, 3 lembar daun jeruk",
        "600 ml air matang & garam secukupnya",
      ],
      steps: [
        "Blender halus bawang merah, bawang putih, kunyit, cabai merah, ketumbar, dan asam sunti giling.",
        "Susun potongan ikan di dalam wajan, balurkan bumbu halus bersama serai dan daun jeruk.",
        "Tuang air matang, nyalakan api sedang dan masak perlahan tanpa terlalu sering mengaduk agar ikan tetap utuh.",
        "Tambahkan cabai hijau utuh dan koreksi rasa garam saat kuah mendidih harum.",
        "Masak hingga kuah sedikit mengental dan ikan matang sempurna. Sajikan selagi panas.",
      ],
    },
    {
      id: "resep-kari-aceh",
      title: "Kari Daging Rempah Daun Temurui",
      time: "45 Menit",
      difficulty: "Menengah",
      servings: "5 Porsi",
      image:
        "https://images.unsplash.com/photo-1666818398897-381dd5eb9139?auto=format&fit=crop&w=900&q=80",
      excerpt:
        "Kuah kari merah keemasan yang kaya rempah dengan santan gurih lembut, siap dinikmati bersama nasi atau roti canai.",
      linkedProducts: ["bumbu-kari-aceh", "sambal-asam-udeung"],
      ingredients: [
        "1 kg daging sapi potong dadu (atau ayam kampung)",
        "1 kemasan Bumbu Kari Aceh & Daun Temurui SUNTI_DAPU (150 g)",
        "2 buah kentang kupas potong empat",
        "500 ml santan cair & 250 ml santan kental",
        "500 ml air, 2 batang serai, dan 1 sdt garam",
        "Sambal Asam Udeung SUNTI_DAPU sebagai pelengkap",
      ],
      steps: [
        "Tumis Bumbu Kari Aceh bersama serai menggunakan 3 sdm minyak selama 3 menit hingga aroma rempah semerbak.",
        "Masukkan potongan daging, aduk hingga berubah warna dan terbalut bumbu.",
        "Tuang air dan santan cair, masak dengan api kecil selama 30 menit hingga daging empuk.",
        "Masukkan potongan kentang dan santan kental, aduk perlahan agar santan tidak pecah.",
        "Masak hingga kentang lembut dan minyak rempah naik ke permukaan. Sajikan dengan pelengkap Sambal Asam Udeung.",
      ],
    },
  ];

  const TESTIMONIALS = [
    {
      name: "Cut Meutia Rahma",
      location: "Perantau Aceh di Jakarta Selatan",
      product: "Paket Rantau Rindu Kampung",
      rating: 5,
      quote:
        "Akhirnya ketemu asam sunti yang teksturnya pas, tidak terlalu asin, dan aromanya persis buatan nenek di Pidie. Keumamah suwirnya langsung habis dalam tiga hari di kos.",
    },
    {
      name: "Hendra Wijaya",
      location: "Bandung — Pecinta Kuliner Nusantara",
      product: "Sambal Asam Udeung & Bumbu Kari Aceh",
      rating: 5,
      quote:
        "Packing jar kacanya super rapi dan aman sampai Bandung tanpa bocor sedikit pun. Sambal asam udeungnya segar banget, dimakan pakai nasi hangat saja sudah luar biasa.",
    },
    {
      name: "dr. Farah Diba",
      location: "Surabaya — Pembeli Hampers Keluarga",
      product: "Hampers Eksklusif Pinto Aceh",
      rating: 5,
      quote:
        "Pesan 6 boks hampers untuk oleh-oleh keluarga besar dan rekan kerja. Semua memuji desain boksnya yang elegan sekaligus rasa sambal dan keumamahnya yang autentik.",
    },
  ];

  const FAQS = [
    {
      q: "Berapa lama daya tahan produk SUNTI_DAPU saat pengiriman ke luar Aceh?",
      a: "Semua produk kami dirancang aman untuk pengiriman jarak jauh (2–6 hari perjalanan). Asam sunti tahan hingga 12 bulan di suhu sejuk, keumamah vakum tahan 3–6 bulan, sedangkan sambal dan bumbu disegel induksi agar aman 14–30 hari suhu ruang dan hingga 3–4 bulan di kulkas.",
    },
    {
      q: "Apakah seluruh produk SUNTI_DAPU halal dan bebas pengawet kimia?",
      a: "Ya, 100% bahan kami halal, menggunakan bahan alami tanpa pengawet sintetis maupun pewarna buatan. Ketahanan pangan dijaga secara alami melalui penjemuran matahari, garam laut, pengasapan kayu, serta sterilisasi jar kaca dan segel vakum.",
    },
    {
      q: "Bagaimana cara memesan dan menghitung ongkos kirim?",
      a: 'Tambahkan produk pilihan Anda ke keranjang, isi nama serta alamat pengiriman di panel keranjang, lalu klik "Checkout via WhatsApp". Pesan pesanan akan terformat otomatis dan admin kami akan segera mengonfirmasi ongkos kirim terbaik (Gratis Ongkir untuk belanja minimal Rp 250.000).',
    },
    {
      q: "Apakah bisa pesan paket hampers custom dengan kartu ucapan untuk acara kantor atau hari raya?",
      a: "Bisa sekali. Kami melayani hampers korporat, hantaran keluarga, dan acara khusus dengan kartu ucapan personal serta pilihan isi paket sesuai anggaran. Silakan hubungi kami lewat formulir Kontak atau tombol WhatsApp.",
    },
    {
      q: "Bagaimana jika toples pecah atau segel kemasan rusak saat diterima?",
      a: "Kami memberikan Garansi Ganti Baru 100%. Cukup kirimkan foto atau video unboxing melalui WhatsApp maksimal 24 jam setelah paket tiba, dan tim kami akan langsung mengirimkan produk pengganti tanpa biaya tambahan.",
    },
  ];

  /* =========================================================
   * STATE APLIKASI
   * ========================================================= */
  const state = {
    category: "Semua",
    search: "",
    spice: "semua",
    sort: "unggulan",
    activeFlavorId: FLAVORS[0].id,
    cart: loadCartFromStorage(),
  };

  let filterTimer = null;

  /* =========================================================
   * UTILITAS AMAN (ANTI-XSS & VALIDASI)
   * ========================================================= */
  function formatIDR(amount) {
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
  }

  function sanitizeText(value, maxLen) {
    return String(value || "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .trim()
      .slice(0, maxLen);
  }

  function findProductById(id) {
    return PRODUCTS.find((item) => item.id === id) || null;
  }

  function loadCartFromStorage() {
    try {
      const raw = window.localStorage.getItem(STORE_CONFIG.cartStorageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (entry) =>
            entry && typeof entry.id === "string" && findProductById(entry.id),
        )
        .map((entry) => ({
          id: entry.id,
          qty: Math.min(99, Math.max(1, Math.floor(Number(entry.qty) || 1))),
        }));
    } catch (_err) {
      return [];
    }
  }

  function saveCartToStorage() {
    try {
      window.localStorage.setItem(
        STORE_CONFIG.cartStorageKey,
        JSON.stringify(state.cart),
      );
    } catch (_err) {
      showToast("Keranjang tersimpan sementara di sesi ini.", "error");
    }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function attachImageFallback(imgNode) {
    imgNode.addEventListener("error", function handleImgError() {
      if (imgNode.dataset.fallbackApplied === "1") return;
      imgNode.dataset.fallbackApplied = "1";
      imgNode.src = FALLBACK_SVG;
    });
  }

  function createSafeImage(src, alt, className, lazy) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    if (className) img.className = className;
    if (lazy) img.loading = "lazy";
    img.decoding = "async";
    attachImageFallback(img);
    return img;
  }

  function createStarsText(rating) {
    const rounded = Math.round(Number(rating) || 5);
    return "★".repeat(Math.min(5, Math.max(1, rounded)));
  }

  /* =========================================================
   * NOTIFIKASI TOAST (TANPA ALERT / CONFIRM BAWAAN)
   * ========================================================= */
  function showToast(message, type) {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = el(
      "div",
      "toast-item rounded-2xl px-4 py-3 text-sm font-medium flex items-center gap-3" +
        (type === "error" ? " toast-error" : ""),
    );
    const dot = el(
      "span",
      "w-2.5 h-2.5 rounded-full flex-shrink-0 " +
        (type === "error" ? "bg-danger" : "bg-gold"),
    );
    const textNode = el("span", "", message);
    toast.appendChild(dot);
    toast.appendChild(textNode);
    container.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add("opacity-0", "transition-opacity", "duration-300");
      window.setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }, 3000);
  }

  /* =========================================================
   * LOGIKA KERANJANG BELANJA (LOCALSTORAGE)
   * ========================================================= */
  function getCartCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, item) => {
      const product = findProductById(item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }

  function addToCart(productId, quantity) {
    const product = findProductById(productId);
    if (!product) return;

    const addQty = Math.min(20, Math.max(1, Math.floor(Number(quantity) || 1)));
    const existing = state.cart.find((item) => item.id === productId);

    if (existing) {
      existing.qty = Math.min(99, existing.qty + addQty);
    } else {
      state.cart.push({ id: productId, qty: addQty });
    }

    saveCartToStorage();
    renderCart();
    showToast(product.name + " (" + addQty + "x) masuk keranjang.");
  }

  function updateCartQty(productId, delta) {
    const index = state.cart.findIndex((item) => item.id === productId);
    if (index === -1) return;

    const nextQty = state.cart[index].qty + delta;
    if (nextQty <= 0) {
      const removed = findProductById(productId);
      state.cart.splice(index, 1);
      showToast(
        (removed ? removed.name : "Produk") + " dihapus dari keranjang.",
      );
    } else {
      state.cart[index].qty = Math.min(99, nextQty);
    }

    saveCartToStorage();
    renderCart();
  }

  function removeFromCart(productId) {
    const product = findProductById(productId);
    state.cart = state.cart.filter((item) => item.id !== productId);
    saveCartToStorage();
    renderCart();
    if (product) showToast(product.name + " dihapus dari keranjang.");
  }

  function clearCart() {
    state.cart = [];
    saveCartToStorage();
    hideClearConfirm();
    renderCart();
    showToast("Keranjang belanja telah dikosongkan.");
  }

  function renderCart() {
    const badge = document.getElementById("cart-badge");
    const summary = document.getElementById("cart-item-summary");
    const listEl = document.getElementById("cart-items-list");
    const emptyEl = document.getElementById("cart-empty-state");
    const formEl = document.getElementById("checkout-form");
    const footerEl = document.getElementById("cart-footer");
    const subtotalEl = document.getElementById("cart-subtotal");
    const barText = document.getElementById("shipping-bar-text");
    const barFill = document.getElementById("shipping-bar-fill");

    const totalQty = getCartCount();
    const subtotal = getCartSubtotal();

    badge.textContent = String(totalQty);
    summary.textContent = totalQty + " item dipilih";
    subtotalEl.textContent = formatIDR(subtotal);

    const remaining = Math.max(
      0,
      STORE_CONFIG.freeShippingThreshold - subtotal,
    );
    const pct = Math.min(
      100,
      Math.round((subtotal / STORE_CONFIG.freeShippingThreshold) * 100),
    );
    barFill.value = pct;

    if (subtotal === 0) {
      barText.textContent =
        "Belanja minimal " +
        formatIDR(STORE_CONFIG.freeShippingThreshold) +
        " untuk Gratis Ongkir se-Indonesia.";
    } else if (remaining > 0) {
      barText.textContent =
        "Tambah " +
        formatIDR(remaining) +
        " lagi untuk mendapatkan Gratis Ongkir.";
    } else {
      barText.textContent =
        "Selamat! Pesanan Anda memenuhi syarat Gratis Ongkir se-Indonesia.";
    }

    listEl.replaceChildren();

    if (state.cart.length === 0) {
      emptyEl.classList.remove("hidden");
      formEl.classList.add("hidden");
      footerEl.classList.add("hidden");
      hideClearConfirm();
      return;
    }

    emptyEl.classList.add("hidden");
    formEl.classList.remove("hidden");
    footerEl.classList.remove("hidden");

    state.cart.forEach((entry) => {
      const product = findProductById(entry.id);
      if (!product) return;

      const row = el(
        "article",
        "rounded-2xl bg-surface p-3.5 border border-forest-soft flex gap-3 items-start",
      );
      const thumbWrap = el(
        "div",
        "w-16 h-16 rounded-xl overflow-hidden bg-ivory-deep flex-shrink-0",
      );
      thumbWrap.appendChild(
        createSafeImage(
          product.image,
          product.name,
          "w-full h-full object-cover",
          true,
        ),
      );

      const info = el("div", "flex-1 min-w-0");
      const topRow = el("div", "flex items-start justify-between gap-2");
      const title = el(
        "h4",
        "font-semibold text-sm text-forest leading-snug",
        product.name,
      );
      const delBtn = el(
        "button",
        "text-xs text-muted hover:text-danger font-medium flex-shrink-0 px-1",
        "Hapus",
      );
      delBtn.type = "button";
      delBtn.setAttribute("aria-label", "Hapus " + product.name);
      delBtn.addEventListener("click", () => removeFromCart(product.id));
      topRow.appendChild(title);
      topRow.appendChild(delBtn);

      const meta = el(
        "p",
        "text-xs text-muted mt-0.5",
        product.weight + " • " + formatIDR(product.price),
      );

      const bottomRow = el(
        "div",
        "flex items-center justify-between gap-2 mt-2.5",
      );
      const stepper = el(
        "div",
        "inline-flex items-center rounded-full border border-forest-soft bg-ivory-elevated",
      );

      const minusBtn = el(
        "button",
        "w-8 h-8 flex items-center justify-center text-forest font-bold hover:bg-ivory-deep rounded-l-full",
        "−",
      );
      minusBtn.type = "button";
      minusBtn.setAttribute("aria-label", "Kurangi jumlah " + product.name);
      minusBtn.addEventListener("click", () => updateCartQty(product.id, -1));

      const qtyText = el(
        "span",
        "px-2.5 text-xs font-bold text-forest",
        String(entry.qty),
      );

      const plusBtn = el(
        "button",
        "w-8 h-8 flex items-center justify-center text-forest font-bold hover:bg-ivory-deep rounded-r-full",
        "+",
      );
      plusBtn.type = "button";
      plusBtn.setAttribute("aria-label", "Tambah jumlah " + product.name);
      plusBtn.addEventListener("click", () => updateCartQty(product.id, 1));

      stepper.appendChild(minusBtn);
      stepper.appendChild(qtyText);
      stepper.appendChild(plusBtn);

      const lineTotal = el(
        "span",
        "text-sm font-bold text-forest",
        formatIDR(product.price * entry.qty),
      );

      bottomRow.appendChild(stepper);
      bottomRow.appendChild(lineTotal);

      info.appendChild(topRow);
      info.appendChild(meta);
      info.appendChild(bottomRow);

      row.appendChild(thumbWrap);
      row.appendChild(info);
      listEl.appendChild(row);
    });
  }

  /* =========================================================
   * RENDER KATALOG, FILTER & SORTING
   * ========================================================= */
  function renderCategoryPills() {
    const container = document.getElementById("category-pills");
    container.replaceChildren();

    CATEGORIES.forEach((cat) => {
      const btn = el(
        "button",
        "pill-btn" + (state.category === cat ? " is-active" : ""),
        cat,
      );
      btn.type = "button";
      btn.setAttribute(
        "aria-pressed",
        state.category === cat ? "true" : "false",
      );
      btn.addEventListener("click", () => {
        state.category = cat;
        renderCategoryPills();
        renderProductsWithLoading();
      });
      container.appendChild(btn);
    });
  }

  function getFilteredProducts() {
    const q = state.search.toLowerCase();

    const filtered = PRODUCTS.filter((p) => {
      const matchCat =
        state.category === "Semua" || p.category === state.category;
      const matchSpice =
        state.spice === "semua" || p.spiceLevel === state.spice;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.ingredients.some((ing) => ing.toLowerCase().includes(q));
      return matchCat && matchSpice && matchSearch;
    });

    const sorted = filtered.slice();
    switch (state.sort) {
      case "terlaris":
        sorted.sort((a, b) => b.sold - a.sold);
        break;
      case "harga-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "harga-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "nama-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "id"));
        break;
      default:
        sorted.sort(
          (a, b) => a.featuredRank - b.featuredRank || b.sold - a.sold,
        );
        break;
    }
    return sorted;
  }

  function renderProductsWithLoading() {
    const loadingEl = document.getElementById("catalog-loading");
    const gridEl = document.getElementById("product-grid");
    const emptyEl = document.getElementById("catalog-empty");

    if (filterTimer) window.clearTimeout(filterTimer);
    gridEl.classList.add("hidden");
    emptyEl.classList.add("hidden");
    loadingEl.classList.remove("hidden");

    filterTimer = window.setTimeout(() => {
      loadingEl.classList.add("hidden");
      renderProducts();
    }, 180);
  }

  function renderProducts() {
    const gridEl = document.getElementById("product-grid");
    const emptyEl = document.getElementById("catalog-empty");
    const countEl = document.getElementById("catalog-count");

    const items = getFilteredProducts();
    countEl.textContent =
      "Menampilkan " + items.length + " dari " + PRODUCTS.length + " produk";
    gridEl.replaceChildren();

    if (items.length === 0) {
      gridEl.classList.add("hidden");
      emptyEl.classList.remove("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    gridEl.classList.remove("hidden");

    items.forEach((product) => {
      const card = el(
        "article",
        "product-card rounded-3xl bg-surface border border-forest-soft overflow-hidden flex flex-col shadow-xs",
      );

      const media = el("div", "card-media relative");
      media.appendChild(createSafeImage(product.image, product.name, "", true));

      const topBadge = el(
        "span",
        "absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-forest text-ivory text-xs font-semibold shadow-sm",
        product.badge,
      );
      const weightBadge = el(
        "span",
        "absolute bottom-3 right-3 px-2.5 py-1 rounded-full glass-card text-forest text-xs font-semibold",
        product.weight,
      );
      media.appendChild(topBadge);
      media.appendChild(weightBadge);

      const body = el("div", "p-5 flex-1 flex flex-col");
      const metaRow = el(
        "div",
        "flex items-center justify-between gap-2 text-xs",
      );
      metaRow.appendChild(
        el(
          "span",
          "font-semibold uppercase tracking-wider text-gold-deep",
          product.category,
        ),
      );
      metaRow.appendChild(
        el(
          "span",
          "text-muted font-medium",
          "★ " + product.rating.toFixed(1) + " (" + product.sold + ")",
        ),
      );

      const title = el(
        "h3",
        "font-display text-xl font-bold text-forest mt-2 leading-snug",
        product.name,
      );
      const desc = el(
        "p",
        "text-sm text-muted mt-2 leading-relaxed flex-1",
        product.shortDesc,
      );

      const priceWrap = el(
        "div",
        "mt-4 pt-4 border-t border-forest-soft flex items-end justify-between gap-2",
      );
      const priceCol = el("div");
      if (product.originalPrice) {
        priceCol.appendChild(
          el(
            "p",
            "text-xs text-muted line-through",
            formatIDR(product.originalPrice),
          ),
        );
      }
      priceCol.appendChild(
        el(
          "p",
          "font-display text-xl font-bold text-forest",
          formatIDR(product.price),
        ),
      );
      priceWrap.appendChild(priceCol);
      priceWrap.appendChild(
        el(
          "span",
          "text-xs px-2.5 py-1 rounded-full bg-ivory-deep text-forest font-medium",
          product.spiceLabel,
        ),
      );

      const actions = el("div", "mt-4 grid grid-cols-2 gap-2.5");
      const detailBtn = el(
        "button",
        "btn-outline py-2.5 px-3 rounded-full text-xs sm:text-sm font-semibold",
        "Lihat Detail",
      );
      detailBtn.type = "button";
      detailBtn.addEventListener("click", () => openProductModal(product.id));

      const addBtn = el(
        "button",
        "btn-primary py-2.5 px-3 rounded-full text-xs sm:text-sm font-semibold",
        "+ Keranjang",
      );
      addBtn.type = "button";
      addBtn.addEventListener("click", () => addToCart(product.id, 1));

      actions.appendChild(detailBtn);
      actions.appendChild(addBtn);

      body.appendChild(metaRow);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(priceWrap);
      body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      gridEl.appendChild(card);
    });
  }

  /* =========================================================
   * RENDER PAKET BUNDLING OLEH-OLEH
   * ========================================================= */
  function renderBundles() {
    const grid = document.getElementById("bundle-grid");
    grid.replaceChildren();

    PRODUCTS.filter((p) => p.isBundle).forEach((bundle) => {
      const savings = bundle.originalPrice
        ? bundle.originalPrice - bundle.price
        : 0;
      const card = el(
        "article",
        "bundle-card rounded-3xl overflow-hidden flex flex-col",
      );

      const media = el("div", "card-media relative");
      media.appendChild(createSafeImage(bundle.image, bundle.name, "", true));
      if (savings > 0) {
        media.appendChild(
          el(
            "span",
            "absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-gold text-forest-dark text-xs font-bold shadow-sm",
            "Hemat " + formatIDR(savings),
          ),
        );
      }

      const body = el("div", "p-6 flex-1 flex flex-col");
      body.appendChild(
        el(
          "p",
          "text-xs uppercase tracking-widest text-gold-light font-semibold",
          bundle.bundleSubtitle || "Paket Kurasi",
        ),
      );
      body.appendChild(
        el(
          "h3",
          "font-display text-2xl font-bold text-ivory mt-1",
          bundle.name,
        ),
      );

      const ul = el("ul", "mt-4 space-y-2 text-sm text-ivory-soft flex-1");
      (bundle.bundleItems || []).forEach((line) => {
        const li = el("li", "flex items-start gap-2");
        li.appendChild(el("span", "text-gold-light font-bold", "•"));
        li.appendChild(el("span", "", line));
        ul.appendChild(li);
      });
      body.appendChild(ul);

      const priceRow = el(
        "div",
        "mt-6 pt-4 border-t border-ivory-subtle flex items-baseline justify-between gap-2",
      );
      const prices = el("div");
      if (bundle.originalPrice) {
        prices.appendChild(
          el(
            "p",
            "text-xs text-ivory-soft line-through opacity-75",
            formatIDR(bundle.originalPrice),
          ),
        );
      }
      prices.appendChild(
        el(
          "p",
          "font-display text-2xl font-bold text-gold-light",
          formatIDR(bundle.price),
        ),
      );
      priceRow.appendChild(prices);
      priceRow.appendChild(
        el("span", "text-xs text-ivory-soft", bundle.weight),
      );
      body.appendChild(priceRow);

      const actions = el("div", "mt-5 grid grid-cols-2 gap-2.5");
      const detailBtn = el(
        "button",
        "py-3 px-3 rounded-full border border-gold-soft text-ivory text-xs sm:text-sm font-semibold hover:bg-forest-dark transition",
        "Isi Paket",
      );
      detailBtn.type = "button";
      detailBtn.addEventListener("click", () => openProductModal(bundle.id));

      const buyBtn = el(
        "button",
        "btn-gold py-3 px-3 rounded-full text-xs sm:text-sm font-bold",
        "+ Keranjang",
      );
      buyBtn.type = "button";
      buyBtn.addEventListener("click", () => addToCart(bundle.id, 1));

      actions.appendChild(detailBtn);
      actions.appendChild(buyBtn);
      body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* =========================================================
   * RENDER JELAJAH RASA
   * ========================================================= */
  function renderFlavors() {
    const tabsEl = document.getElementById("flavor-tabs");
    const panelEl = document.getElementById("flavor-panel");
    tabsEl.replaceChildren();
    panelEl.replaceChildren();

    FLAVORS.forEach((flavor) => {
      const isActive = flavor.id === state.activeFlavorId;
      const btn = el(
        "button",
        "pill-btn" + (isActive ? " is-active" : ""),
        flavor.tabLabel,
      );
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      btn.addEventListener("click", () => {
        state.activeFlavorId = flavor.id;
        renderFlavors();
      });
      tabsEl.appendChild(btn);
    });

    const active =
      FLAVORS.find((f) => f.id === state.activeFlavorId) || FLAVORS[0];

    const imgWrap = el(
      "div",
      "lg:col-span-5 flavor-media rounded-2xl overflow-hidden border border-forest-soft",
    );
    imgWrap.appendChild(
      createSafeImage(
        active.image,
        active.title,
        "w-full h-full object-cover",
        true,
      ),
    );

    const content = el("div", "lg:col-span-7 space-y-4");
    content.appendChild(
      el("p", "section-eyebrow", "Asal Tradisi: " + active.origin),
    );
    content.appendChild(
      el(
        "h3",
        "font-display text-2xl sm:text-3xl font-bold text-forest",
        active.title,
      ),
    );

    const tagRow = el("div", "flex flex-wrap gap-2");
    active.tags.forEach((tag) => {
      tagRow.appendChild(
        el(
          "span",
          "px-3 py-1 rounded-full bg-gold-tint text-gold-deep text-xs font-semibold",
          tag,
        ),
      );
    });
    content.appendChild(tagRow);

    content.appendChild(el("p", "text-muted leading-relaxed", active.summary));

    const usageBox = el(
      "div",
      "rounded-2xl bg-ivory p-4 border border-forest-soft",
    );
    usageBox.appendChild(
      el(
        "p",
        "text-xs font-bold uppercase tracking-wider text-forest",
        "Peran di Dapur Aceh",
      ),
    );
    usageBox.appendChild(el("p", "text-sm text-muted mt-1", active.usage));
    content.appendChild(usageBox);

    const ctaBtn = el(
      "button",
      "btn-primary px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2",
      "Lihat Produk " + active.categoryFilter + " →",
    );
    ctaBtn.type = "button";
    ctaBtn.addEventListener("click", () => {
      state.category = active.categoryFilter;
      state.search = "";
      state.spice = "semua";
      document.getElementById("search-input").value = "";
      document.getElementById("spice-filter").value = "semua";
      document.getElementById("clear-search-btn").classList.add("hidden");
      renderCategoryPills();
      renderProducts();
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
    });
    content.appendChild(ctaBtn);

    panelEl.appendChild(imgWrap);
    panelEl.appendChild(content);
  }

  /* =========================================================
   * RENDER RESEP, TESTIMONI & FAQ
   * ========================================================= */
  function renderRecipes() {
    const grid = document.getElementById("recipe-grid");
    grid.replaceChildren();

    RECIPES.forEach((recipe) => {
      const card = el(
        "article",
        "recipe-card rounded-3xl bg-surface border border-forest-soft overflow-hidden flex flex-col shadow-xs",
      );

      const media = el("div", "card-media relative");
      media.appendChild(createSafeImage(recipe.image, recipe.title, "", true));
      media.appendChild(
        el(
          "span",
          "absolute top-3.5 left-3.5 px-3 py-1 rounded-full glass-card text-forest text-xs font-semibold",
          recipe.time + " • " + recipe.difficulty,
        ),
      );

      const body = el("div", "p-6 flex-1 flex flex-col");
      body.appendChild(
        el(
          "p",
          "text-xs font-semibold uppercase tracking-wider text-gold-deep",
          recipe.servings,
        ),
      );
      body.appendChild(
        el(
          "h3",
          "font-display text-xl font-bold text-forest mt-1.5",
          recipe.title,
        ),
      );
      body.appendChild(
        el(
          "p",
          "text-sm text-muted mt-2 leading-relaxed flex-1",
          recipe.excerpt,
        ),
      );

      const btn = el(
        "button",
        "btn-outline mt-5 w-full py-2.5 px-4 rounded-full text-sm font-semibold",
        "Baca Resep Lengkap",
      );
      btn.type = "button";
      btn.addEventListener("click", () => openRecipeModal(recipe.id));
      body.appendChild(btn);

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderTestimonials() {
    const grid = document.getElementById("testimonial-grid");
    grid.replaceChildren();

    TESTIMONIALS.forEach((item) => {
      const card = el(
        "article",
        "testimonial-card rounded-3xl bg-surface p-6 border border-forest-soft shadow-xs flex flex-col justify-between gap-5",
      );

      const top = el("div", "space-y-3");
      top.appendChild(
        el(
          "p",
          "text-gold text-base tracking-widest",
          createStarsText(item.rating),
        ),
      );
      top.appendChild(
        el(
          "p",
          "text-sm sm:text-base text-ink leading-relaxed",
          '"' + item.quote + '"',
        ),
      );

      const bottom = el("div", "pt-4 border-t border-forest-soft");
      bottom.appendChild(
        el("p", "font-display font-bold text-forest text-base", item.name),
      );
      bottom.appendChild(el("p", "text-xs text-muted mt-0.5", item.location));
      bottom.appendChild(
        el(
          "span",
          "inline-block mt-2 px-2.5 py-1 rounded-full bg-ivory-deep text-forest text-xs font-medium",
          "Pembeli Terverifikasi • " + item.product,
        ),
      );

      card.appendChild(top);
      card.appendChild(bottom);
      grid.appendChild(card);
    });
  }

  function renderFaqs() {
    const list = document.getElementById("faq-list");
    list.replaceChildren();

    FAQS.forEach((item, idx) => {
      const wrapper = el(
        "div",
        "faq-item rounded-2xl bg-surface border border-forest-soft overflow-hidden",
      );
      const answerId = "faq-answer-" + idx;

      const btn = el(
        "button",
        "w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-forest text-sm sm:text-base",
      );
      btn.type = "button";
      btn.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
      btn.setAttribute("aria-controls", answerId);

      const qSpan = el("span", "", item.q);
      const chevron = el(
        "span",
        "faq-chevron text-gold-deep text-lg flex-shrink-0",
        "▾",
      );
      chevron.setAttribute("aria-hidden", "true");
      btn.appendChild(qSpan);
      btn.appendChild(chevron);

      const ansWrap = el(
        "div",
        "px-5 sm:px-6 pb-5 text-sm text-muted leading-relaxed border-t border-forest-soft pt-3" +
          (idx === 0 ? "" : " hidden"),
      );
      ansWrap.id = answerId;
      ansWrap.textContent = item.a;

      if (idx === 0) wrapper.classList.add("is-open");

      btn.addEventListener("click", () => {
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
        ansWrap.classList.toggle("hidden", isOpen);
        wrapper.classList.toggle("is-open", !isOpen);
      });

      wrapper.appendChild(btn);
      wrapper.appendChild(ansWrap);
      list.appendChild(wrapper);
    });
  }

  /* =========================================================
   * MODAL PRODUK & MODAL RESEP
   * ========================================================= */
  function openProductModal(productId) {
    const product = findProductById(productId);
    if (!product) return;

    const modal = document.getElementById("product-modal");
    const body = document.getElementById("product-modal-body");
    body.replaceChildren();

    let modalQty = 1;

    const imgCol = el("div", "md:col-span-5 space-y-3");
    const imgBox = el(
      "div",
      "rounded-2xl overflow-hidden bg-ivory-deep h-64 md:h-80 border border-forest-soft",
    );
    imgBox.appendChild(
      createSafeImage(
        product.image,
        product.name,
        "w-full h-full object-cover",
        false,
      ),
    );
    imgCol.appendChild(imgBox);

    const metaGrid = el("div", "grid grid-cols-2 gap-2.5 text-xs");
    const box1 = el("div", "rounded-xl bg-ivory p-3 border border-forest-soft");
    box1.appendChild(el("p", "text-muted", "Berat Bersih"));
    box1.appendChild(el("p", "font-bold text-forest mt-0.5", product.weight));

    const box2 = el("div", "rounded-xl bg-ivory p-3 border border-forest-soft");
    box2.appendChild(el("p", "text-muted", "Daya Tahan"));
    box2.appendChild(
      el("p", "font-bold text-forest mt-0.5", product.shelfLife),
    );
    metaGrid.appendChild(box1);
    metaGrid.appendChild(box2);
    imgCol.appendChild(metaGrid);

    const detailCol = el("div", "md:col-span-7 space-y-4");
    const headBadges = el("div", "flex flex-wrap items-center gap-2");
    headBadges.appendChild(
      el(
        "span",
        "px-3 py-1 rounded-full bg-gold-tint text-gold-deep text-xs font-bold",
        product.category,
      ),
    );
    headBadges.appendChild(
      el(
        "span",
        "px-3 py-1 rounded-full bg-ivory-deep text-forest text-xs font-semibold",
        product.spiceLabel,
      ),
    );
    detailCol.appendChild(headBadges);

    const title = el(
      "h2",
      "font-display text-2xl sm:text-3xl font-bold text-forest leading-tight",
      product.name,
    );
    title.id = "modal-product-title";
    detailCol.appendChild(title);

    const priceBox = el("div", "flex items-baseline gap-3");
    priceBox.appendChild(
      el(
        "p",
        "font-display text-2xl font-bold text-forest",
        formatIDR(product.price),
      ),
    );
    if (product.originalPrice) {
      priceBox.appendChild(
        el(
          "p",
          "text-sm text-muted line-through",
          formatIDR(product.originalPrice),
        ),
      );
    }
    priceBox.appendChild(
      el(
        "span",
        "text-xs text-muted",
        "★ " + product.rating.toFixed(1) + " • " + product.sold + " terjual",
      ),
    );
    detailCol.appendChild(priceBox);

    detailCol.appendChild(
      el("p", "text-sm text-muted leading-relaxed", product.description),
    );

    const ingSection = el(
      "div",
      "rounded-2xl bg-ivory p-4 border border-forest-soft space-y-2",
    );
    ingSection.appendChild(
      el(
        "h3",
        "text-xs font-bold uppercase tracking-wider text-forest",
        "Komposisi Bahan",
      ),
    );
    const ul = el("ul", "text-sm text-ink space-y-1");
    product.ingredients.forEach((ing) => {
      const li = el("li", "flex items-start gap-2");
      li.appendChild(el("span", "text-gold-deep font-bold", "•"));
      li.appendChild(el("span", "", ing));
      ul.appendChild(li);
    });
    ingSection.appendChild(ul);
    detailCol.appendChild(ingSection);

    const storageNote = el(
      "p",
      "text-xs text-muted",
      "Saran Penyimpanan: " + product.storage,
    );
    detailCol.appendChild(storageNote);

    const actionRow = el(
      "div",
      "pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3",
    );
    const qtyBox = el(
      "div",
      "inline-flex items-center justify-between sm:justify-center rounded-full border border-forest-soft bg-ivory-elevated px-1",
    );
    const qtyDisplay = el("span", "px-4 text-sm font-bold text-forest", "1");

    const decBtn = el(
      "button",
      "w-10 h-10 rounded-full text-forest font-bold hover:bg-ivory-deep",
      "−",
    );
    decBtn.type = "button";
    decBtn.setAttribute("aria-label", "Kurangi jumlah");
    decBtn.addEventListener("click", () => {
      modalQty = Math.max(1, modalQty - 1);
      qtyDisplay.textContent = String(modalQty);
      addBtn.textContent =
        "Tambah ke Keranjang • " + formatIDR(product.price * modalQty);
    });

    const incBtn = el(
      "button",
      "w-10 h-10 rounded-full text-forest font-bold hover:bg-ivory-deep",
      "+",
    );
    incBtn.type = "button";
    incBtn.setAttribute("aria-label", "Tambah jumlah");
    incBtn.addEventListener("click", () => {
      modalQty = Math.min(20, modalQty + 1);
      qtyDisplay.textContent = String(modalQty);
      addBtn.textContent =
        "Tambah ke Keranjang • " + formatIDR(product.price * modalQty);
    });

    qtyBox.appendChild(decBtn);
    qtyBox.appendChild(qtyDisplay);
    qtyBox.appendChild(incBtn);

    const addBtn = el(
      "button",
      "btn-primary flex-1 py-3.5 px-6 rounded-full text-sm font-semibold",
      "Tambah ke Keranjang • " + formatIDR(product.price),
    );
    addBtn.type = "button";
    addBtn.addEventListener("click", () => {
      addToCart(product.id, modalQty);
      closeModal(modal);
    });

    actionRow.appendChild(qtyBox);
    actionRow.appendChild(addBtn);
    detailCol.appendChild(actionRow);

    body.appendChild(imgCol);
    body.appendChild(detailCol);
    openModal(modal);
  }

  function openRecipeModal(recipeId) {
    const recipe = RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return;

    const modal = document.getElementById("recipe-modal");
    const body = document.getElementById("recipe-modal-body");
    body.replaceChildren();

    const wrap = el("div", "space-y-5");
    const banner = el(
      "div",
      "rounded-2xl overflow-hidden h-56 border border-forest-soft",
    );
    banner.appendChild(
      createSafeImage(
        recipe.image,
        recipe.title,
        "w-full h-full object-cover",
        false,
      ),
    );
    wrap.appendChild(banner);

    wrap.appendChild(
      el(
        "p",
        "section-eyebrow",
        recipe.time + " • " + recipe.difficulty + " • " + recipe.servings,
      ),
    );
    const title = el(
      "h2",
      "font-display text-2xl sm:text-3xl font-bold text-forest",
      recipe.title,
    );
    title.id = "modal-recipe-title";
    wrap.appendChild(title);

    const ingBox = el(
      "div",
      "rounded-2xl bg-ivory p-5 border border-forest-soft space-y-2",
    );
    ingBox.appendChild(
      el("h3", "font-display font-bold text-lg text-forest", "Bahan-Bahan"),
    );
    const ingList = el("ul", "text-sm text-ink space-y-1.5");
    recipe.ingredients.forEach((ing) => {
      const li = el("li", "flex items-start gap-2");
      li.appendChild(el("span", "text-gold-deep font-bold", "•"));
      li.appendChild(el("span", "", ing));
      ingList.appendChild(li);
    });
    ingBox.appendChild(ingList);
    wrap.appendChild(ingBox);

    const stepBox = el("div", "space-y-2.5");
    stepBox.appendChild(
      el("h3", "font-display font-bold text-lg text-forest", "Langkah Memasak"),
    );
    const ol = el("ol", "space-y-2.5 text-sm text-muted");
    recipe.steps.forEach((step, index) => {
      const li = el("li", "flex items-start gap-3");
      li.appendChild(
        el(
          "span",
          "w-6 h-6 rounded-full bg-forest text-ivory text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5",
          String(index + 1),
        ),
      );
      li.appendChild(el("span", "leading-relaxed", step));
      ol.appendChild(li);
    });
    stepBox.appendChild(ol);
    wrap.appendChild(stepBox);

    const addAllBtn = el(
      "button",
      "btn-primary w-full py-3.5 px-6 rounded-full text-sm font-semibold",
      "Masukkan Bahan Kunci SUNTI_DAPU ke Keranjang",
    );
    addAllBtn.type = "button";
    addAllBtn.addEventListener("click", () => {
      recipe.linkedProducts.forEach((pid) => addToCart(pid, 1));
      closeModal(modal);
      openCartDrawer();
    });
    wrap.appendChild(addAllBtn);

    body.appendChild(wrap);
    openModal(modal);
  }

  function openModal(modalEl) {
    modalEl.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
    const anyOpen =
      !document.getElementById("product-modal").classList.contains("hidden") ||
      !document.getElementById("recipe-modal").classList.contains("hidden") ||
      !document.getElementById("cart-backdrop").classList.contains("hidden");
    if (!anyOpen) document.body.classList.remove("overflow-hidden");
  }

  function openCartDrawer() {
    const backdrop = document.getElementById("cart-backdrop");
    const openBtn = document.getElementById("open-cart-btn");
    backdrop.classList.remove("hidden");
    openBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("overflow-hidden");
  }

  function closeCartDrawer() {
    const backdrop = document.getElementById("cart-backdrop");
    const openBtn = document.getElementById("open-cart-btn");
    backdrop.classList.add("hidden");
    openBtn.setAttribute("aria-expanded", "false");
    hideClearConfirm();
    closeModal(backdrop);
  }

  function showClearConfirm() {
    document.getElementById("clear-cart-confirm").classList.remove("hidden");
  }

  function hideClearConfirm() {
    document.getElementById("clear-cart-confirm").classList.add("hidden");
  }

  /* =========================================================
   * CHECKOUT WHATSAPP & FORM KONTAK
   * ========================================================= */
  function buildWhatsAppUrl(text) {
    return (
      "https://wa.me/" +
      STORE_CONFIG.whatsappNumber +
      "?text=" +
      encodeURIComponent(text)
    );
  }

  function handleWhatsAppCheckout() {
    const errorEl = document.getElementById("checkout-error");
    const buyerName = sanitizeText(
      document.getElementById("buyer-name").value,
      80,
    );
    const buyerAddress = sanitizeText(
      document.getElementById("buyer-address").value,
      220,
    );
    const buyerNotes = sanitizeText(
      document.getElementById("buyer-notes").value,
      160,
    );

    if (state.cart.length === 0) {
      showToast(
        "Keranjang masih kosong. Silakan pilih produk terlebih dahulu.",
        "error",
      );
      return;
    }

    if (buyerName.length < 2 || buyerAddress.length < 8) {
      errorEl.textContent =
        "Mohon lengkapi nama pemesan dan alamat pengiriman terlebih dahulu.";
      errorEl.classList.remove("hidden");
      return;
    }

    errorEl.classList.add("hidden");

    const lines = [
      "Halo *SUNTI_DAPU - Dapur Warisan Aceh*, saya ingin memesan:",
      "",
    ];

    state.cart.forEach((entry, idx) => {
      const product = findProductById(entry.id);
      if (!product) return;
      lines.push(
        idx +
          1 +
          ". " +
          product.name +
          " (" +
          product.weight +
          ") x" +
          entry.qty +
          " = " +
          formatIDR(product.price * entry.qty),
      );
    });

    const subtotal = getCartSubtotal();
    lines.push("");
    lines.push("*Subtotal Produk:* " + formatIDR(subtotal));
    lines.push(
      subtotal >= STORE_CONFIG.freeShippingThreshold
        ? "*Promo:* Memenuhi syarat Gratis Ongkir se-Indonesia"
        : "*Ongkir:* Mohon dibantu estimasi ongkir ke alamat berikut",
    );
    lines.push("");
    lines.push("*Nama Pemesan:* " + buyerName);
    lines.push("*Alamat Pengiriman:* " + buyerAddress);
    if (buyerNotes) lines.push("*Catatan:* " + buyerNotes);
    lines.push("");
    lines.push("Terima kasih!");

    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    showToast("Pesanan disiapkan! Melanjutkan ke WhatsApp SUNTI_DAPU.");
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    const errorEl = document.getElementById("contact-error");
    const name = sanitizeText(
      document.getElementById("contact-name").value,
      80,
    );
    const topic = sanitizeText(
      document.getElementById("contact-topic").value,
      60,
    );
    const city = sanitizeText(
      document.getElementById("contact-city").value,
      80,
    );
    const message = sanitizeText(
      document.getElementById("contact-message").value,
      400,
    );

    if (name.length < 2 || city.length < 2 || message.length < 10) {
      errorEl.textContent =
        "Mohon isi nama, kota tujuan, dan pesan minimal 10 karakter.";
      errorEl.classList.remove("hidden");
      return;
    }

    errorEl.classList.add("hidden");
    const composed = [
      "Halo *SUNTI_DAPU*, saya ingin berkonsultasi:",
      "*Nama:* " + name,
      "*Keperluan:* " + topic,
      "*Kota:* " + city,
      "*Pesan:* " + message,
    ].join("\n");

    window.open(buildWhatsAppUrl(composed), "_blank", "noopener,noreferrer");
    event.target.reset();
    showToast("Pesan siap dikirim melalui WhatsApp SUNTI_DAPU.");
  }

  function handleNewsletterSubmit(event) {
    event.preventDefault();
    const input = document.getElementById("newsletter-email");
    const email = sanitizeText(input.value, 100);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailPattern.test(email)) {
      showToast("Mohon masukkan alamat email yang valid.", "error");
      return;
    }

    input.value = "";
    showToast(
      "Terima kasih! Kabar panen & promo akan dikirim ke " + email + ".",
    );
  }

  /* =========================================================
   * SCROLL REVEAL & INTERAKSI UI
   * ========================================================= */
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((node) => observer.observe(node));
  }

  function bindEvents() {
    const header = document.getElementById("site-header");
    const scrollTopBtn = document.getElementById("scroll-top-btn");

    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY || window.pageYOffset;
        header.classList.toggle("is-scrolled", y > 24);
        if (y > 420) {
          scrollTopBtn.classList.remove("hidden");
          scrollTopBtn.classList.add("flex");
        } else {
          scrollTopBtn.classList.add("hidden");
          scrollTopBtn.classList.remove("flex");
        }
      },
      { passive: true },
    );

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Mobile Menu
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const iconOpen = document.getElementById("menu-icon-open");
    const iconClose = document.getElementById("menu-icon-close");

    function closeMobileMenu() {
      mobileMenu.classList.add("hidden");
      mobileBtn.setAttribute("aria-expanded", "false");
      iconOpen.classList.remove("hidden");
      iconClose.classList.add("hidden");
    }

    mobileBtn.addEventListener("click", () => {
      const willOpen = mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden", !willOpen);
      mobileBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      iconOpen.classList.toggle("hidden", willOpen);
      iconClose.classList.toggle("hidden", !willOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Search, Spice Filter & Sort
    const searchInput = document.getElementById("search-input");
    const clearSearchBtn = document.getElementById("clear-search-btn");
    const spiceFilter = document.getElementById("spice-filter");
    const sortSelect = document.getElementById("sort-select");
    const resetFilterBtn = document.getElementById("reset-filter-btn");

    searchInput.addEventListener("input", () => {
      state.search = sanitizeText(searchInput.value, 80);
      if (state.search) {
        clearSearchBtn.classList.remove("hidden");
        clearSearchBtn.classList.add("flex");
      } else {
        clearSearchBtn.classList.add("hidden");
        clearSearchBtn.classList.remove("flex");
      }
      renderProductsWithLoading();
    });

    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.search = "";
      clearSearchBtn.classList.add("hidden");
      clearSearchBtn.classList.remove("flex");
      renderProducts();
      searchInput.focus();
    });

    spiceFilter.addEventListener("change", () => {
      state.spice = spiceFilter.value;
      renderProductsWithLoading();
    });

    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      renderProductsWithLoading();
    });

    resetFilterBtn.addEventListener("click", () => {
      state.category = "Semua";
      state.search = "";
      state.spice = "semua";
      state.sort = "unggulan";
      searchInput.value = "";
      spiceFilter.value = "semua";
      sortSelect.value = "unggulan";
      clearSearchBtn.classList.add("hidden");
      renderCategoryPills();
      renderProducts();
    });

    // Cart Drawer
    document
      .getElementById("open-cart-btn")
      .addEventListener("click", openCartDrawer);
    document
      .getElementById("close-cart-btn")
      .addEventListener("click", closeCartDrawer);
    document.getElementById("cart-browse-btn").addEventListener("click", () => {
      closeCartDrawer();
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
    });

    document
      .getElementById("cart-backdrop")
      .addEventListener("click", (event) => {
        if (event.target.id === "cart-backdrop") closeCartDrawer();
      });

    document
      .getElementById("clear-cart-trigger")
      .addEventListener("click", showClearConfirm);
    document
      .getElementById("confirm-clear-yes")
      .addEventListener("click", clearCart);
    document
      .getElementById("confirm-clear-no")
      .addEventListener("click", hideClearConfirm);
    document
      .getElementById("whatsapp-checkout-btn")
      .addEventListener("click", handleWhatsAppCheckout);

    // Modals
    const productModal = document.getElementById("product-modal");
    const recipeModal = document.getElementById("recipe-modal");

    document
      .getElementById("close-product-modal")
      .addEventListener("click", () => closeModal(productModal));
    document
      .getElementById("close-recipe-modal")
      .addEventListener("click", () => closeModal(recipeModal));

    productModal.addEventListener("click", (event) => {
      if (event.target === productModal) closeModal(productModal);
    });
    recipeModal.addEventListener("click", (event) => {
      if (event.target === recipeModal) closeModal(recipeModal);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (!productModal.classList.contains("hidden")) closeModal(productModal);
      if (!recipeModal.classList.contains("hidden")) closeModal(recipeModal);
      if (
        !document.getElementById("cart-backdrop").classList.contains("hidden")
      )
        closeCartDrawer();
    });

    // Forms & Static Image Fallbacks
    document
      .getElementById("contact-form")
      .addEventListener("submit", handleContactSubmit);
    document
      .getElementById("newsletter-form")
      .addEventListener("submit", handleNewsletterSubmit);

    ["hero-main-img", "story-main-img"].forEach((id) => {
      const node = document.getElementById(id);
      if (node) attachImageFallback(node);
    });
  }

  /* =========================================================
   * INISIALISASI APLIKASI
   * ========================================================= */
  function init() {
    const yearNode = document.getElementById("current-year");
    if (yearNode) yearNode.textContent = String(new Date().getFullYear());

    renderCategoryPills();
    renderProducts();
    renderBundles();
    renderFlavors();
    renderRecipes();
    renderTestimonials();
    renderFaqs();
    renderCart();
    bindEvents();
    initScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
