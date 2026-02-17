document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.banner__list-item');
  const canvases = document.querySelectorAll('.banner__canvas');
  const animations = Array.from(canvases).map(c => c.dataset.src);

  let lottieInstances = Array(canvases.length).fill(null);
  let currentIndex = 0;
  let slideInterval;

  function loadAnimation(index) {
    if (lottieInstances[index]) return Promise.resolve();

    return new Promise((resolve, reject) => {
      const canvas = canvases[index];
      const animData = {
        container: canvas,
        renderer: 'canvas',
        loop: false,
        autoplay: false,
        path: animations[index]
      };
      lottieInstances[index] = lottie.loadAnimation(animData);
      lottieInstances[index].addEventListener('DOMLoaded', () => resolve());
      lottieInstances[index].addEventListener('data_failed', reject);
    });
  }

  function showSlide(index) {
    loadAnimation(index).then(() => {
      canvases.forEach((canvas, i) => {
        const isActive = i === index;
        canvas.classList.toggle('active', isActive);
        const anim = lottieInstances[i];
        if (anim) {
          anim.stop();
          if (isActive) requestAnimationFrame(() => anim.play());
        }
      });

      items.forEach((item, i) => {
        item.classList.toggle('active', i === index);
      });
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % canvases.length;
    showSlide(currentIndex);
  }

  function startSlider() {
    clearInterval(slideInterval);
    showSlide(currentIndex);
    slideInterval = setInterval(nextSlide, 3000);
  }

  items.forEach((item, index) => {
    item.addEventListener('click', () => {
      currentIndex = index;
      showSlide(index);
      clearInterval(slideInterval);
      startSlider();
    });
  });

  loadAnimation(0).then(() => {
    requestAnimationFrame(() => {
      showSlide(0);
      startSlider();
    });
  });
});
