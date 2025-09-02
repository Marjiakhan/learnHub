// change navbar styles on scroll
window.addEventListener('scroll', () => {
  document.querySelector('nav').classList.toggle(
    'window-scroll',
    window.scrollY > 100
  );
});

// show/hide faq answer
const faqs = document.querySelectorAll('.faq');

faqs.forEach(faq => {
  faq.addEventListener('click', () => {
    faq.classList.toggle('open');

    // change icon
    const icon = faq.querySelector('.faq__icon i');
    if (icon.className === 'uil uil-plus') {
      icon.className = 'uil uil-minus';
    } else {
      icon.className = 'uil uil-plus';
    }
  });
});


/*============ slider========= */

  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  let currentIndex = 0;

  function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
  });
  slides[index].classList.add('active');
}


  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  });

  showSlide(currentIndex);



// document.addEventListener("DOMContentLoaded", () => {
//   const navbarContainer = document.getElementById("navbar-placeholder");

//   if (!navbarContainer) {
//     console.warn("Navbar placeholder not found.");
//     return;
//   }

//   // Determine correct path to navbar.html
//   const path = window.location.pathname.includes("/HTML/")
//     ? "navbar.html"
//     : "HTML/navbar.html";

//   fetch(path)
//     .then(response => {
//       if (!response.ok) throw new Error("Navbar fetch failed");
//       return response.text();
//     })
//     .then(data => {
//       navbarContainer.innerHTML = data;
//     })
//     .catch(error => {
//       console.error("Error loading navbar:", error);
//     });
// });
