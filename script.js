 function revealElements() {
      const elements = document.querySelectorAll('.reveal, .fade, .zoom');

      elements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight - 100;

        if (elementTop < windowHeight) {
          el.classList.add('active');
        }
      });
    }

    window.addEventListener('scroll', revealElements);
    window.addEventListener('load', revealElements);
