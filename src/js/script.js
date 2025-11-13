// Seleciona todos os carrosséis da página
const carousels = document.querySelectorAll(".carousel");

carousels.forEach((carousel) => {
  const slidesContainer = carousel.querySelector(".slides");
  const slides = carousel.querySelectorAll(".slides > div");
  const descriptionsContainer = carousel.nextElementSibling; // o container .descriptions está logo abaixo do carrossel
  const descriptions =
    descriptionsContainer.querySelectorAll(".slide-description");
  const btnPrev = carousel.querySelector(".btn-prev");
  const btnNext = carousel.querySelector(".btn-next");

  let index = 0;
  const numberOfSlides = slides.length - 1;
  let intervalId;

  // Função para mostrar o slide atual
  const showSlide = () => {
    // Move o carrossel
    slidesContainer.style.transform = `translateX(-${index * 100}%)`;

    // Mostra a descrição correta e oculta as outras
    descriptions.forEach((description, i) => {
      if (i === index) {
        description.classList.remove("hidden");
      } else {
        description.classList.add("hidden");
      }
    });
  };

  // Funções de navegação
  const prevSlide = () => {
    index = index > 0 ? index - 1 : numberOfSlides;
    showSlide();
  };

  const nextSlide = () => {
    index = index < numberOfSlides ? index + 1 : 0;
    showSlide();
  };

  // Botões
  btnPrev.addEventListener("click", prevSlide);
  btnNext.addEventListener("click", nextSlide);

  // Auto-slide com pausa ao passar o mouse
  const startAutoSlide = () => {
    intervalId = setInterval(nextSlide, 10000); // muda a cada 10 segundos
  };

  const stopAutoSlide = () => {
    clearInterval(intervalId);
  };

  carousel.addEventListener("mouseenter", stopAutoSlide);
  carousel.addEventListener("mouseleave", startAutoSlide);

  // Navegação por teclado (setas esquerda/direita)
  carousel.setAttribute("tabindex", "0"); // permite foco
  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      prevSlide();
      stopAutoSlide();
    } else if (event.key === "ArrowRight") {
      nextSlide();
      stopAutoSlide();
    }
  });

  // Inicializa o primeiro slide
  showSlide();
  startAutoSlide();
});
