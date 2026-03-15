// Mobile menu toggle (if needed)
document.addEventListener('DOMContentLoaded', function() {
  // Highlight active page in navigation
  const currentPage = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // Dropdown for mobile
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(drop => {
    drop.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        drop.classList.toggle('open');
        const menu = drop.querySelector('.dropdown-menu');
        if (menu) menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
      }
    });
  });
});