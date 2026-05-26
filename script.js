/**
 * SCRIPT.JS - KODE JAVASCRIPT SEDERHANA UNTUK LANDING PAGE
 * Mudah dipelajari dan dimodifikasi oleh mahasiswa pemula.
 */

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. HAMBURGER MENU (Buka Tutup Menu Mobile)
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function() {
            menuToggle.classList.toggle("active");
            navLinks.classList.toggle("active");
        });

        // Menutup menu otomatis jika salah satu item link diklik
        const navItems = document.querySelectorAll(".nav-item");
        navItems.forEach(item => {
            item.addEventListener("click", function() {
                menuToggle.classList.remove("active");
                navLinks.classList.remove("active");
            });
        });
    }

    // 2. ACTIVE NAV LINK ON SCROLL (Penanda Posisi Menu Aktif)
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-item");

    window.addEventListener("scroll", function() {
        let currentSectionId = "";
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Evaluasi posisi scroll terhadap posisi section dikurangi offset navbar
            if (window.pageYOffset >= (sectionTop - 90)) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navItems.forEach(item => {
            item.classList.remove("active");
            if (item.getAttribute("href") === `#${currentSectionId}`) {
                item.classList.add("active");
            }
        });
    });

    // 3. SCROLL REVEAL ANIMATION (Animasi Memudar Sederhana)
    const revealElements = document.querySelectorAll(".scroll-reveal");

    function checkReveal() {
        const triggerBottom = window.innerHeight * 0.85; // Dipicu saat elemen mencapai 85% tinggi layar

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < triggerBottom) {
                element.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", checkReveal);
    checkReveal(); // Jalankan sekali di awal pemuatan halaman

    // 4. IMAGE ERROR HANDLER (Penanganan jika Gambar Link Gagal Dimuat)
    const allImages = document.querySelectorAll("img");

    allImages.forEach(img => {
        img.addEventListener("error", function() {
            const altText = this.getAttribute("alt") || "Gambar Konten";
            
            // Membuat elemen visual kotak pengganti abu-abu (Fallback)
            const fallbackDiv = document.createElement("div");
            fallbackDiv.className = "image-error-fallback";
            fallbackDiv.innerHTML = `<div>🖼️<br><strong>Gambar Belum Ditambahkan</strong><br><small>(${altText})</small></div>`;
            
            if (this.parentNode) {
                this.parentNode.replaceChild(fallbackDiv, this);
            }
        });
    });

    // 5. INTERAKSI SIDEBAR MINI LMS (belajar.html)
    const subbabLinks = document.querySelectorAll(".subbab-link");
    const mainMateriTitle = document.getElementById("main-materi-title");
    const mainMateriText = document.getElementById("main-materi-text");

    if (subbabLinks.length > 0 && mainMateriTitle && mainMateriText) {
        subbabLinks.forEach(link => {
            link.addEventListener("click", function(e) {
                if (this.getAttribute("href") === "#") {
                    e.preventDefault();
                }

                subbabLinks.forEach(item => item.classList.remove("active"));
                this.classList.add("active");

                const judulBaru = this.textContent;
                mainMateriTitle.textContent = judulBaru;
                
                // Menampilkan teks dinamis simulasi
                mainMateriText.innerHTML = `
                    <p>Anda saat ini berada pada materi: <strong>${judulBaru}</strong>.</p>
                    <p>Halaman ini disiapkan secara khusus sebagai placeholder modular yang fleksibel. Mahasiswa dapat dengan mudah mengganti isi atau menambahkan konten teks, infografis, maupun tautan video pembelajaran interaktif pada file <code>belajar.html</code> sesuai pembagian tugas kelompok.</p>
                    <p><em>Saran Pengembangan:</em> Gunakan tag HTML standar seperti <code>&lt;p&gt;</code> untuk paragraf, atau gunakan tag embed iframe untuk menyisipkan game atau kuis edukasi dari luar!</p>
                `;
            });
        });
    }
});