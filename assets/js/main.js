// 1. Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. Filter Destinasi Logic
const filterButtons = document.querySelectorAll('.btn-filter');
const destinationItems = document.querySelectorAll('.destination-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        destinationItems.forEach(item => {
            if (filterValue === 'all' || item.classList.contains(filterValue)) {
                item.classList.remove('d-none');
                setTimeout(() => item.classList.add('visible'), 100); 
            } else {
                item.classList.add('d-none');
                item.classList.remove('visible');
            }
        });
    });
});

// 3. Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
});
document.querySelectorAll('.fade-in-scroll').forEach((el) => observer.observe(el));


// --- 4. DATABASE WISATA LENGKAP (12 ITEM) ---
// --- DATABASE WISATA LENGKAP (DESKRIPSI DETIL) ---
const wisataData = {
    'jaddih': {
        title: "Bukit Jaddih",
        location: "Parseh, Socah, Bangkalan",
        category: "Wisata Alam & Fotografi",
        image: "https://images.unsplash.com/photo-1518182170546-0766dd6fcd56?auto=format&fit=crop&w=800&q=80",
        desc: "Bukit Jaddih adalah sebuah fenomena keindahan alam yang terbentuk dari aktivitas penambangan batu kapur putih. Sering disebut sebagai 'Cappadocia'-nya Madura, tempat ini menyuguhkan lanskap tebing-tebing kapur artistik yang memanjakan mata. <br><br> Di tengah area bukit, terdapat genangan air alami berwarna biru tosca yang dikenal sebagai Danau Biru, menciptakan kontras warna yang menakjubkan dengan dinding kapur putih. Pengunjung dapat menyewa rakit tradisional untuk mengelilingi danau atau mendaki ke puncak bukit untuk mendapatkan panorama matahari terbenam yang epik.",
        price: "Rp 5.000 - Rp 10.000",
        hours: "07.00 - 18.00 WIB",
        wa: "Halo Admin, saya butuh info lengkap tentang paket wisata ke Bukit Jaddih."
    },
    'toroan': {
        title: "Air Terjun Toroan",
        location: "Ketapang, Sampang",
        category: "Wisata Alam",
        image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80",
        desc: "Air Terjun Toroan menawarkan pemandangan langka yang jarang ditemukan di Indonesia, yaitu air terjun air tawar setinggi 20 meter yang alirannya jatuh langsung bermuara ke laut lepas (Pantai Utara Madura). <br><br> Dikelilingi oleh bebatuan karang besar yang alami dan pepohonan rindang, tempat ini menjadi sangat eksotis. Waktu terbaik untuk berkunjung adalah saat sore hari, di mana Anda bisa menyaksikan siluet air terjun berpadu dengan matahari terbenam (sunset) berwarna keemasan. Suara gemuruh air terjun yang bersahutan dengan deburan ombak menciptakan suasana relaksasi yang sempurna.",
        price: "Rp 5.000",
        hours: "06.00 - 18.00 WIB",
        wa: "Halo Admin, saya butuh info lengkap tentang paket wisata ke Air Terjun Toroan."
    },
    'keraton': {
        title: "Museum Keraton Sumenep",
        location: "Kota Sumenep",
        category: "Wisata Sejarah & Budaya",
        image: "https://images.unsplash.com/photo-1599579786605-92873d19553e?auto=format&fit=crop&w=800&q=80",
        desc: "Dibangun pada tahun 1762 pada masa pemerintahan Panembahan Sumolo, Keraton Sumenep adalah satu-satunya keraton di Jawa Timur yang bangunan aslinya masih utuh dan terawat. Arsitekturnya dirancang oleh Lauw Piango, seorang arsitek berdarah Tionghoa, yang memadukan gaya Islam, Eropa, Jawa, dan Tiongkok secara harmonis. <br><br> Di dalam kompleks ini terdapat Museum yang menyimpan benda-benda bersejarah seperti Kereta Kencana 'My Lord' pemberian Kerajaan Inggris, Al-Qur'an raksasa tulisan tangan, serta berbagai senjata pusaka peninggalan raja-raja terdahulu. Pengunjung juga bisa melihat Taman Sari (pemandian putri raja) yang ikonik.",
        price: "Rp 5.000 - Rp 10.000",
        hours: "07.00 - 15.30 WIB",
        wa: "Halo Admin, saya butuh info lengkap tentang Museum Keraton Sumenep."
    },
    'iyang': {
        title: "Gili Iyang (Pulau Oksigen)",
        location: "Dungkek, Sumenep",
        category: "Wisata Kesehatan",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        desc: "Gili Iyang dinobatkan sebagai tempat dengan kadar oksigen terbaik kedua di dunia (20,9%) setelah Laut Mati di Yordania. Udara di sini sangat segar, bersih, dan bebas polusi, yang dipercaya membuat penduduk lokalnya awet muda dan berumur panjang. <br><br> Selain wisata kesehatan, pulau ini memiliki pemandangan alam yang menakjubkan seperti 'Batu Canggah' (tebing karang berlubang menghadap laut), Gua Mahakarya dengan stalaktit yang indah, serta hamparan pantai pasir putih. Sangat cocok bagi Anda yang ingin menjauh dari hiruk-pikuk kota untuk healing.",
        price: "Biaya Perahu (Nego)",
        hours: "24 Jam",
        wa: "Halo Admin, saya tertarik trip ke Gili Iyang."
    },
    'labak': {
        title: "Gili Labak",
        location: "Talango, Sumenep",
        category: "Wisata Bahari",
        image: "https://images.unsplash.com/photo-1544551763-46a8723ba3f9?auto=format&fit=crop&w=800&q=80",
        desc: "Sering disebut sebagai 'Maldives'-nya Madura, Gili Labak adalah surga tersembunyi bagi pecinta snorkeling dan diving. Pulau kecil ini dikelilingi oleh pasir putih yang sangat halus dan air laut gradasi biru muda yang jernih sebening kristal. <br><br> Terumbu karang di sini masih sangat terjaga dengan biota laut yang beragam, seperti ikan badut (nemo) dan bintang laut. Ombaknya yang tenang membuat pulau ini aman untuk berenang bersama keluarga. Anda bisa mengelilingi seluruh pulau ini dengan berjalan kaki hanya dalam waktu 30 menit.",
        price: "Gratis (Sewa Perahu Berbayar)",
        hours: "24 Jam",
        wa: "Halo Admin, saya tertarik trip ke Gili Labak."
    },
    'lonmalang': {
        title: "Pantai Lon Malang",
        location: "Batu Lengger, Sampang",
        category: "Wisata Alam & Keluarga",
        image: "https://images.unsplash.com/photo-1520454974749-611b7248bc68?auto=format&fit=crop&w=800&q=80",
        desc: "Pantai Lon Malang menawarkan suasana yang berbeda dengan pantai lainnya. Ciri khas utamanya adalah hamparan pasir putih bersih yang dipadukan dengan ribuan pohon cemara udang yang rimbun di sepanjang bibir pantai, menciptakan suasana teduh dan sejuk. <br><br> Destinasi ini sangat ramah keluarga dan sering menjadi lokasi favorit untuk berkemah (camping). Fasilitasnya pun lengkap, mulai dari spot foto instagramable, penyewaan ATV untuk berkeliling pantai, hingga deretan warung kuliner lokal yang menyajikan seafood segar.",
        price: "Rp 5.000",
        hours: "07.00 - 17.30 WIB",
        wa: "Halo Admin, saya butuh info lengkap tentang Pantai Lon Malang."
    },
    'bukittinggi': {
        title: "Bukit Tinggi Daramista",
        location: "Lenteng, Sumenep",
        category: "Wisata Alam & Selfie",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
        desc: "Terletak di dataran tinggi, Bukit Tinggi Daramista menawarkan udara yang sejuk dengan pemandangan panorama alam hijau yang luas. Tempat ini dirancang khusus sebagai destinasi wisata kekinian dengan banyak spot foto kreatif, seperti rumah pohon, gardu pandang, dan taman bunga. <br><br> Saat malam hari, tempat ini berubah menjadi sangat romantis dengan hiasan lampu-lampu gantung dan pemandangan gemerlap lampu kota Sumenep dari ketinggian. Cocok untuk pasangan muda mudi maupun wisata keluarga.",
        price: "Rp 5.000",
        hours: "08.00 - 22.00 WIB",
        wa: "Halo Admin, saya butuh info tentang Bukit Tinggi Daramista."
    },
    'geger': {
        title: "Bukit Geger",
        location: "Geger, Bangkalan",
        category: "Wisata Alam & Religi",
        image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80",
        desc: "Bukit Geger adalah kawasan hutan wisata seluas 42 hektar yang didominasi oleh pohon mahoni yang menjulang tinggi, menciptakan suasana asri dan menenangkan. Bagi pecinta alam, tempat ini ideal untuk hiking ringan atau sekadar piknik. <br><br> Selain keindahan alamnya, Bukit Geger memiliki nilai sejarah dan spiritual yang kuat. Di puncaknya terdapat situs gua-gua kuno, termasuk Gua Potre Koneng, yang dipercaya masyarakat setempat sebagai tempat pertapaan leluhur dan nenek moyang orang Madura.",
        price: "Rp 5.000",
        hours: "07.00 - 17.00 WIB",
        wa: "Halo Admin, saya butuh info lengkap tentang Bukit Geger."
    },
    'ratu': {
        title: "Wisata Puncak Ratu",
        location: "Pegantenan, Pamekasan",
        category: "Wisata Alam",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
        desc: "Berada di ketinggian sekitar 200 mdpl, Puncak Ratu sering disebut sebagai tempat wisata yang vibes-nya mirip dengan daerah Puncak Bogor atau Paralayang di Batu. Dari sini, pengunjung dapat menikmati lanskap kota Pamekasan secara utuh dari ketinggian. <br><br> Dikelilingi oleh pohon sengon yang rindang, tempat ini menyediakan banyak panggung kayu (deck view) yang menjorok ke tebing, menjadi spot terbaik untuk menikmati matahari terbit maupun terbenam dengan udara yang sejuk.",
        price: "Rp 5.000 - Rp 10.000",
        hours: "07.00 - 21.00 WIB",
        wa: "Halo Admin, saya butuh info lengkap tentang Puncak Ratu."
    },
    'slopeng': {
        title: "Pantai Slopeng",
        location: "Dasuk, Sumenep",
        category: "Wisata Alam",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80",
        desc: "Pantai Slopeng adalah salah satu pantai legendaris di Madura yang memiliki keunikan topografi berupa gundukan gunung pasir (sand dunes) yang sangat luas, menyerupai gurun pasir kecil. Pengunjung sering bermain seluncuran pasir di sini. <br><br> Garis pantainya sangat panjang (sekitar 6 km) dengan ombak yang tenang dan air yang dangkal, sehingga sangat aman untuk anak-anak bermain air. Di sepanjang pantai juga banyak tumbuh pohon siwalan dan kelapa yang menambah keasrian suasana.",
        price: "Rp 5.000",
        hours: "07.00 - 18.00 WIB",
        wa: "Halo Admin, saya butuh info lengkap tentang Pantai Slopeng."
    },
    'api': {
        title: "Api Tak Kunjung Padam",
        location: "Tlanakan, Pamekasan",
        category: "Wisata Alam Unik",
        image: "https://images.unsplash.com/photo-1496317556649-f930d733eea3?auto=format&fit=crop&w=800&q=80",
        desc: "Sebuah fenomena geologi langka di mana api keluar dari dalam perut bumi secara alami dan tidak pernah padam, bahkan saat hujan deras sekalipun. Fenomena ini disebabkan oleh kandungan gas metana di bawah tanah, namun diselimuti oleh legenda lokal tentang kesaktian Ki Moko. <br><br> Pengunjung biasanya memanfaatkan api abadi ini untuk membakar jagung atau sekadar menghangatkan badan di malam hari. Ini adalah destinasi wajib bagi mereka yang ingin melihat keajaiban alam yang unik di Madura.",
        price: "Rp 5.000",
        hours: "24 Jam",
        wa: "Halo Admin, saya mau tanya lokasi Api Tak Kunjung Padam."
    },
    'masjid': {
        title: "Masjid Jami' Sumenep",
        location: "Alun-alun Kota Sumenep",
        category: "Wisata Religi & Arsitektur",
        image: "https://images.unsplash.com/photo-1564121211835-e88c852648ab?auto=format&fit=crop&w=800&q=80",
        desc: "Masjid Jami' Sumenep adalah salah satu masjid tertua dan terindah di Nusantara, dibangun pada tahun 1787. Arsitekturnya sangat khas dan penuh filosofi, terutama pada bagian gerbang utamanya (Gapura) yang sangat kental dengan nuansa Tiongkok. <br><br> Bangunan utama masjid didominasi warna putih dan kuning dengan pilar-pilar besar yang menunjukkan pengaruh budaya Eropa dan Jawa. Masjid ini menjadi simbol toleransi dan akulturasi budaya yang kuat di Madura, serta menjadi pusat kegiatan keagamaan masyarakat Sumenep.",
        price: "Gratis / Infaq",
        hours: "24 Jam (Waktu Sholat)",
        wa: "Halo Admin, saya butuh info tentang Masjid Jami Sumenep."
    }
};

// --- FUNGSI TAMPIL MODAL ---
function showDetail(id) {
    const data = wisataData[id];
    if (data) {
        document.getElementById('modalImage').src = data.image;
        document.getElementById('modalTitle').innerText = data.title;
        document.getElementById('modalLocation').innerText = data.location;
        document.getElementById('modalCategory').innerText = data.category;
        document.getElementById('modalDesc').innerText = data.desc;
        document.getElementById('modalPrice').innerText = data.price;
        document.getElementById('modalHours').innerText = data.hours;
        
        // Link WA Otomatis
        const waNumber = "6285650834520";
        const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(data.wa)}`;
        document.getElementById('modalWaLink').href = waUrl;
    }
}