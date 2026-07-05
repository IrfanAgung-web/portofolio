(function() {

// Tambahan fungsi untuk tombol di beranda (Hubungi Saya & Lihat Proyek)
const contactHeroBtn = document.getElementById('contactHeroBtn');
const projectHeroBtn = document.getElementById('projectHeroBtn');

if (contactHeroBtn) {
  contactHeroBtn.addEventListener('click', () => {
    const kontakSection = document.getElementById('kontak');
    if (kontakSection) {
      const headerOffset = 80;
      const elementPosition = kontakSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setActiveButton('kontak');
    }
  });
}

if (projectHeroBtn) {
  projectHeroBtn.addEventListener('click', () => {
    const projectSection = document.getElementById('project');
    if (projectSection) {
      const headerOffset = 80;
      const elementPosition = projectSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setActiveButton('project');
    }
  });
}


  // Daftar semua section ID
  const sections = ['beranda', 'tentang', 'project', 'pendidikan', 'pengalaman', 'blog', 'kontak'];
  const navBtns = document.querySelectorAll('.nav-btn');
  const menuToggle = document.getElementById('menuToggle');
  const navLinksContainer = document.getElementById('navLinks');
  const logo = document.getElementById('logoHome');
  
  // Fungsi scroll ke section tertentu
  function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      const headerOffset = 80; // kompensasi tinggi header sticky
      const elementPosition = targetSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      // Tutup mobile menu jika terbuka
      if (navLinksContainer.classList.contains('open')) {
        navLinksContainer.classList.remove('open');
        // Ubah icon menu toggle kembali ke hamburger
        if (menuToggle) {
          const icon = menuToggle.querySelector('i');
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
      // Update active class pada tombol navigasi
      setActiveButton(sectionId);
    }
  }
  
  // Set active class pada button berdasarkan section yang aktif
  function setActiveButton(activeSectionId) {
    navBtns.forEach(btn => {
      const sectionRef = btn.getAttribute('data-section');
      if (sectionRef === activeSectionId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }
  
  // Event listener untuk setiap tombol navigasi
  navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = btn.getAttribute('data-section');
      if (sectionId) scrollToSection(sectionId);
    });
  });
  
  // Logo click -> scroll ke beranda
  if (logo) {
    logo.addEventListener('click', () => {
      scrollToSection('beranda');
    });
  }
  
  // Toggle menu mobile
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('open');
      const icon = menuToggle.querySelector('i');
      if (navLinksContainer.classList.contains('open')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }
  
  // Menutup menu saat klik di luar (untuk mobile)
  document.addEventListener('click', (e) => {
    if (navLinksContainer && navLinksContainer.classList.contains('open')) {
      const isClickInsideNav = navLinksContainer.contains(e.target);
      const isToggleClick = menuToggle && menuToggle.contains(e.target);
      if (!isClickInsideNav && !isToggleClick) {
        navLinksContainer.classList.remove('open');
        if (menuToggle) {
          const icon = menuToggle.querySelector('i');
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    }
  });
  
  // Scroll spy: update active button saat user scroll
  function updateActiveOnScroll() {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 100; // offset deteksi
    
    for (let i = 0; i < sections.length; i++) {
      const section = document.getElementById(sections[i]);
      if (section) {
        const sectionTop = section.offsetTop - 90;
        const sectionBottom = sectionTop + section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          currentSectionId = sections[i];
          break;
        }
      }
    }
    if (currentSectionId) {
      setActiveButton(currentSectionId);
    } else {
      // Jika di paling atas, aktifkan beranda
      if (window.scrollY < 150) setActiveButton('beranda');
    }
  }
  
  window.addEventListener('scroll', updateActiveOnScroll);
  window.addEventListener('load', () => {
    updateActiveOnScroll();
    // Jika URL memiliki hash, scroll ke section yang dituju
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      if (sections.includes(id)) {
        setTimeout(() => scrollToSection(id), 100);
      }
    }
  });
  
  // Fitur copy email
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = "mailto:agungirfan57@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Tersalin!';
        setTimeout(() => {
          copyBtn.innerHTML = originalText;
        }, 2000);
      } catch (err) {
        alert("Gagal menyalin, silakan salin manual.");
      }
    });
  }
  
  // Jika resize window dan menu mobile terbuka pada mode desktop, tutup otomatis
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && navLinksContainer.classList.contains('open')) {
      navLinksContainer.classList.remove('open');
      if (menuToggle) {
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    }
  });
})();