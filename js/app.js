/* ========================================
   DATA FILM
======================================== */

const films = [
    {
        id: 1,
        title: "Violent Night 2",
        genre: "Action, Comedy",
        year: 2026,
        date: "02.12.2026",
        duration: "1 jam 30 menit",
        poster: "violent night 2.jpeg",
        detailPoster: "violent night 2.jpeg",
        synopsis: "Santa Claus kembali beraksi ketika sebuah kelompok gangster kejam mulai meneror para pedagang di pusat perbelanjaan Silver Bell Mall. Namun, kali ini Santa kehilangan sebagian besar kekuatannya karena melupakan makna Natal yang sebenarnya. Ia harus menemukan kembali keyakinannya pada kebaikan dan berjuang melawan para penjahat dengan cara lain. Dalam keadaan terdesak, Santa meminta bantuan kepada Mrs. Claus untuk menyelamatkan orang-orang yang terancam.",
        trailer: "https://res.cloudinary.com/gqoq5g7n/video/upload/v1795781180/Violent_Night_2___Official_Trailer_1080p.mp4",
        trailerYoutube: "https://youtu.be/FmM2giDwLAE?si=tKi6XZ0uD71tlE3F"
    },
    {
        id: 2,
        title: "3726 MDPL",
        genre: "Drama",
        year: 2026,
        date: "03.12.2026",
        duration: "1 jam 34 menit",
        poster: "3726 mdpl.jpeg",
        synopsis: "Film ini menceritakan Rangga Raja, seorang mahasiswa yang telah menyimpan perasaan kepada Andini Hangura selama empat tahun. Rangga akhirnya memberanikan diri untuk mengungkapkan cintanya di Gunung Rinjani. Andini menerima perasaannya, tetapi hubungan mereka menjadi rumit ketika Bintang, mantan kekasih Andini, kembali dan meminta kesempatan kedua. Di tengah perjalanan pendakian, Andini harus menentukan pilihan antara memulai kisah cinta baru bersama Rangga atau kembali menghadapi masa lalunya bersama Bintang.",
        trailer: "https://res.cloudinary.com/gqoq5g7n/video/upload/v1795781093/3726_MDPL_-_Official_Trailer___3_DESEMBER_DI_BIOSKOP_1080p.mp4",
        trailerYoutube: "https://youtu.be/CSOBUQSDtbs?si=9LoxQCE91H5pohKo"
    },
    {
        id: 3,
        title: "Hajatan Setan",
        genre: "Horror",
        year: 2026,
        date: "03.12.2026",
        duration: "1 jam 39 menit",
        poster: "hajatan setan.jpeg",
        synopsis: "Film ini menceritakan Dara yang kembali ke kampung halamannya, Desa Arjosuro, bersama ibunya, Mbok Darmi, setelah bertahun-tahun pergi. Kepulangannya membuat Dara berhadapan dengan misteri masa lalu keluarganya, termasuk kebakaran pasar yang terjadi 25 tahun lalu dan hilangnya sang ayah secara misterius. Di desa tersebut, terdapat tradisi hajatan pasar setiap bulan Suro yang dipercaya membawa kemakmuran bagi warga. Namun, ketika ibunya tiba-tiba menghilang pada malam perayaan, Dara mulai menyelidiki rahasia mengerikan di balik tradisi tersebut.",
        trailer: "https://res.cloudinary.com/gqoq5g7n/video/upload/v1795781030/Hajatan_Setan_-_Official_Trailer_1080p.mp4",
        trailerYoutube: "https://youtu.be/ivyrKfYUNfU?si=OCpujDTiDVV4d3cg"
    },
    {
        id: 4,
        title: "Ratu Petaka",
        genre: "Horror",
        year: 2026,
        date: "03.12.2026",
        duration: "1 jam 31 menit",
        poster: "ratu petaka.jpeg",
        synopsis: "Lima sahabat mengikuti sebuah kontes kecantikan dan menjadi peserta yang diunggulkan untuk memenangkan kompetisi. Namun, mereka merasa terancam dengan kehadiran Mia, peserta yang selalu mendapat perlakuan istimewa dari panitia. Karena iri dan ingin menyingkirkannya, kelima sahabat tersebut melakukan tindakan kejam hingga menyebabkan Mia meninggal dunia. Mereka kemudian menguburkan jasad Mia dan berusaha merahasiakan kejadian tersebut. Namun, setelah peristiwa itu, kejadian-kejadian aneh dan teror misterius mulai menghantui mereka satu per satu.",
        trailer: "https://res.cloudinary.com/gqoq5g7n/video/upload/v1795781372/RATU_PETAKA_-_OFFICIAL_TRAILER_ENG_SUB__1080p.mp4",
        trailerYoutube: "https://youtu.be/Y9cGZKrbOEI?si=XV5IF9ZySlKtnOPT"
    },
    {
        id: 5,
        title: "Yang Datang dan Yang Pergi",
        genre: "Drama",
        year: 2026,
        date: "03.12.2026",
        duration: "1 jam 52 menit",
        poster: "yang datang dan yang pergi.jpeg",
        synopsis: "Film ini mengisahkan Sinta, seorang perempuan yang mewarisi penginapan tua milik keluarganya bernama Wiryo Guest House. Penginapan tersebut menyimpan banyak kenangan dan cerita masa lalu. Di tengah kesibukannya mengelola penginapan, Sinta kembali bertemu dengan Banawan, teman masa kecil sekaligus pria yang pernah dicintainya. Kehadiran para tamu dengan berbagai kisah kehidupan turut membawa harapan, cinta, dan pengkhianatan yang perlahan memengaruhi kehidupan Sinta dan keluarganya.",
        trailer: "https://res.cloudinary.com/gqoq5g7n/video/upload/v1795780950/Yang_Datang_dan_Yang_Pergi_-_Official_Trailer_1080p.mp4",
        trailerYoutube: "https://youtu.be/qm1V6xQ8btk?si=iigcUTktu1QtLznP"
    },
    {
        id: 6,
        title: "Asterix: The Kingdom Of Nubia",
        genre: "Animation, Comedy, Fantasy",
        year: 2026,
        date: "04.12.2026",
        duration: "1 jam 26 menit",
        poster: "asterix.jpg",
        synopsis: "Petualangan Asterix dan Obelix dimulai ketika ramuan ajaib yang seharusnya memberikan kekuatan justru tercampur dengan ramuan peremajaan. Akibatnya, penduduk desa Galia berubah menjadi anak-anak yang tidak berdaya. Di saat yang sama, pasukan Romawi bersiap menyerang desa mereka. Untuk menemukan penawar dan menyelamatkan penduduk desa, Asterix dan Obelix harus melakukan perjalanan berbahaya menuju Kerajaan Nubia. Mereka harus menghadapi berbagai tantangan demi mengembalikan keadaan seperti semula.",
        trailer: "https://res.cloudinary.com/gqoq5g7n/video/upload/v1795780899/ASTERIX__THE_KINGDOM_OF_NUBIA_Official_Trailer_2026__1080p.mp4",
        trailerYoutube: "https://youtu.be/-lDEjCfp8Ko?si=LtaO8_Zco1E4ZaTz"
    },
    {
        id: 7,
        title: "Ghost Soldier",
        genre: "Action",
        year: 2026,
        date: "02.12.2026",
        duration: "1 jam 30 menit",
        poster: "ghost soldier.jpeg",
        synopsis: "Film ini menceritakan Henry Fitzgerald, seorang mantan tentara pasukan khusus yang memilih hidup tenang dan menyendiri di kampung halamannya. Kehidupan damainya berubah ketika sebuah perusahaan asing berusaha mengambil alih tanah milik warga demi keuntungan besar. Tidak tinggal diam melihat masyarakatnya dirugikan, Henry akhirnya menggunakan kembali kemampuan militernya serta keahliannya dalam mengembangkan senjata. Ia pun menghadapi kelompok bersenjata yang mengancam tempat tinggal dan keselamatan warga.",
        trailer: "https://res.cloudinary.com/gqoq5g7n/video/upload/v1795780612/Ghost_Soldier_kompres.mp4",
        trailerYoutube: "https://youtu.be/l0pTZqZWs-c?si=L8Z68QvzgsUTbXQ_"
    },
    {
        id: 8,
        title: "Dune: Part Three",
        genre: "Sci-Fi",
        year: 2026,
        date: "16.12.2026",
        duration: "2 jam 20 menit",
        poster: "dune.jpg",
        synopsis: "Perjalanan epik berlanjut di dunia Arrakis dengan konflik dan pilihan yang menentukan masa depan.",
        trailer: "https://res.cloudinary.com/gqoq5g7n/video/upload/v1795780705/Dune__Part_Three___Final_Trailer_1080p.mp4",
        trailerYoutube: "https://youtu.be/uJqaGLmZpGo?si=0NrmhsiI3S1HNFr1"
    },
    {
        id: 9,
        title: "Baby Shark Christmas Special:The Santa Contest",
        genre: "Animation",
        year: 2026,
        date: "04.12.2026",
        duration: "50 menit",
        poster: "babyshark.png",
        synopsis: "Film spesial Natal ini menceritakan petualangan Baby Shark dan sahabatnya, William, ketika Santa Claus mengalami kecelakaan dan tidak dapat membagikan hadiah Natal. Untuk mencari pengganti Santa, sebuah perlombaan khusus diadakan di dunia bawah laut. Baby Shark dan teman-temannya mengikuti berbagai tantangan untuk memperebutkan posisi sebagai Santa berikutnya. Namun, mereka harus menghadapi pesaing tak terduga, yaitu Thief Baby Shark, seekor hiu yang memiliki penampilan mirip dengan Baby Shark. Film ini menghadirkan petualangan seru yang dipadukan dengan lagu dan tarian bertema Natal.",
        trailer: "https://res.cloudinary.com/gqoq5g7n/video/upload/v1795780831/Trailer_Baby_Shark_Christmas_Special__The_Santa_Contest___In_Cinemas_December_4_1080p.mp4",
        trailerYoutube: "https://youtu.be/LbXabsU3ufc?si=K6thoceFQRYA6HJZ"
    },
    {
        id: 10,
        title: "Wicker",
        genre: "Drama, Fantasy, Comedy",
        year: 2026,
        date: "02.12.2026",
        duration: "1 jam 45 menit",
        poster: "wicker.jpg",
        synopsis: "Film ini menceritakan seorang perempuan nelayan yang hidup menyendiri di sebuah desa pesisir karena belum menikah. Ia sering menjadi bahan ejekan dan dianggap tidak akan pernah mendapatkan pasangan. Merasa lelah dengan perlakuan masyarakat sekitar, perempuan tersebut memutuskan untuk meminta seorang pengrajin membuatkan suami dari anyaman rotan. Kehadiran sosok suami anyaman tersebut justru membawa perubahan besar dalam kehidupannya. Hubungan mereka kemudian memicu kecemburuan, kekaguman, dan berbagai konflik di tengah masyarakat desa yang masih memegang pandangan tradisional.",
        trailer: "https://res.cloudinary.com/gqoq5g7n/video/upload/v1795780796/WICKER___Official_Trailer___2026_HD__1080p.mp4",
        trailerYoutube: "https://youtu.be/3FqCH-Q_3TM?si=mNzZoYsNfFCBziK1"
    }
];


/* ========================================
   POSTER PATH
======================================== */

const posterPath = "assets/images/posters/";


/* ========================================
   FUNGSI MEMBUAT CARD FILM
======================================== */

function card(f) {
    return `
        <article class="poster-card" data-id="${f.id}" tabindex="0">
            <img
                src="${posterPath + f.poster}"
                alt="Poster ${f.title}"
            >

            <div class="poster-info">
                <h3>${f.title}</h3>
                <p>${f.genre} - ${f.year}</p>
                <small class="release">▣ ${f.date}</small>
            </div>
        </article>
    `;
}


/* ========================================
   FUNGSI MEMBUKA DETAIL FILM
   TRAILER SEBAGAI BACKGROUND
======================================== */

function openFilm(id) {
    const f = films.find(x => x.id === id);

    if (!f) return;

    const modal = document.getElementById("movie-modal");

    if (!modal) return;

    const backgroundVideo = f.trailer
        ? `
            <div class="modal-background">
                <video autoplay muted loop playsinline>
                    <source src="${f.trailer}" type="video/mp4">
                    Browser kamu tidak mendukung video.
                </video>
            </div>
        `
        : `
            <div
                class="modal-background"
                style="
                    background-image: url('${posterPath + (f.detailPoster || f.poster)}');
                    background-size: cover;
                    background-position: center;
                "
            ></div>
        `;

    modal.innerHTML = `
        <section
            class="movie-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Detail ${f.title}"
        >

            ${backgroundVideo}

            <div class="modal-overlay"></div>

            <button
                class="modal-close"
                aria-label="Tutup"
                type="button"
            >
                ×
            </button>

            <div class="modal-content">
                <span class="modal-genre">${f.genre}</span>
                <h2>${f.title}</h2>

                <p class="modal-meta">
                    ${f.year} | ${f.date} | ${f.duration}
                </p>

                <h3>Sinopsis:</h3>
                <p class="modal-synopsis">${f.synopsis}</p>

                <a href="${f.trailerYoutube || '#'}"
                class="btn-trailer"
                target="_blank"
                rel="noopener noreferrer"
                ${f.trailerYoutube ? "" : "hidden"}>
                    <i class="fa-brands fa-youtube"></i>
                    Tonton Trailer
                </a>
            </div>
        </section>
    `;

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

    modal.querySelector(".modal-close")
        .addEventListener("click", closeFilm);

    modal.addEventListener("click", e => {
        if (e.target === modal) {
            closeFilm();
        }
    });

    document.addEventListener("keydown", escClose);
}


/* ========================================
   FUNGSI MENUTUP DETAIL FILM
======================================== */

function closeFilm() {
    const modal = document.getElementById("movie-modal");

    if (modal) {
        modal.classList.remove("show");

        // Menghapus video agar pemutaran berhenti
        modal.innerHTML = "";
    }

    document.body.style.overflow = "";

    document.removeEventListener("keydown", escClose);
}


/* ========================================
   MENUTUP MODAL DENGAN TOMBOL ESCAPE
======================================== */

function escClose(e) {
    if (e.key === "Escape") {
        closeFilm();
    }
}


/* ========================================
   MENU NAVIGASI MOBILE
======================================== */

document.querySelectorAll(".menu-btn").forEach(button => {
    button.addEventListener("click", () => {
        const nav = document.querySelector(".nav");

        if (nav) {
            nav.classList.toggle("open");
        }
    });
});


/* ========================================
   REKOMENDASI FILM DI HALAMAN HOME
======================================== */

const recommend = document.getElementById("recommend-list");

if (recommend) {
    recommend.innerHTML = films
        .slice(0, 5)
        .map(card)
        .join("");

    recommend.addEventListener("click", e => {
        const c = e.target.closest(".poster-card");

        if (c) {
            openFilm(Number(c.dataset.id));
        }
    });

    recommend.addEventListener("keydown", e => {
        const c = e.target.closest(".poster-card");

        if (c && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            openFilm(Number(c.dataset.id));
        }
    });
}


/* ========================================
   KATALOG FILM
======================================== */

const grid = document.getElementById("catalog-list");

if (grid) {
    const genres = [
        "Semua Genre",
        "Action",
        "Drama",
        "Horror",
        "Comedy",
        "Sci-Fi",
        "Fantasy",
        "Animation"
    ];

    let selected = "Semua Genre";

    const genreList = document.getElementById("genre-list");

    if (genreList) {
        genreList.innerHTML = genres
            .map(g => `
                <button
                    class="genre-chip ${g === selected ? "active" : ""}"
                    data-genre="${g}"
                >
                    ${g}
                </button>
            `)
            .join("");
    }


    function render() {
        const searchInput = document.getElementById("search-film");

        const q = searchInput
            ? searchInput.value.toLowerCase()
            : "";

        const result = films.filter(f =>
            (selected === "Semua Genre" ||
             f.genre.split(",").map(g => g.trim()).includes(selected)) &&
            f.title.toLowerCase().includes(q)
        );

        grid.innerHTML = result.map(card).join("");

        const emptyState = document.getElementById("empty-state");

        if (emptyState) {
            emptyState.hidden = result.length > 0;
        }
    }


    if (genreList) {
        genreList.addEventListener("click", e => {
            const b = e.target.closest("button");

            if (!b) return;

            selected = b.dataset.genre;

            genreList.querySelectorAll("button").forEach(x => {
                x.classList.toggle("active", x === b);
            });

            render();
        });
    }


    const searchFilm = document.getElementById("search-film");

    if (searchFilm) {
        searchFilm.addEventListener("input", render);
    }


    grid.addEventListener("click", e => {
        const c = e.target.closest(".poster-card");

        if (c) {
            openFilm(Number(c.dataset.id));
        }
    });

    grid.addEventListener("keydown", e => {
        const c = e.target.closest(".poster-card");

        if (c && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            openFilm(Number(c.dataset.id));
        }
    });

    render();
}


/* ========================================
   PENCARIAN DARI HEADER HOME
======================================== */

const globalSearch = document.getElementById("global-search");

if (globalSearch) {
    globalSearch.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            location.href =
                "catalog.html?q=" + encodeURIComponent(globalSearch.value);
        }
    });
}


/* ========================================
   MEMBACA PENCARIAN DARI URL KATALOG
======================================== */

const params = new URLSearchParams(window.location.search);
const query = params.get("q");

if (query) {
    const searchInput = document.getElementById("search-film");

    if (searchInput) {
        searchInput.value = query;
        searchInput.dispatchEvent(new Event("input"));
    }
}
