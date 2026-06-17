document.addEventListener("DOMContentLoaded", function () {
  // Smooth active nav highlighting on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Reset colors for all links
        navLinks.forEach(link => link.style.color = '');
        
        // Target active navigation element matching the container id
        const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (activeLink) {
          activeLink.style.color = '#3A7D54'; // Accent Highlight green
        }
      }
    });
  }, { 
    // Triggers intersection evaluations when sections enter core layout zones
    rootMargin: '-40% 0px -55% 0px' 
  });

  sections.forEach(section => observer.observe(section));
});