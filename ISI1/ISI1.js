// Ambil tombol
const backToTopButton = document.getElementById("backToTop");

// Tampilkan tombol saat scroll lebih dari 100px
window.onscroll = function() {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    backToTopButton.style.display = "block";
  } else {
    backToTopButton.style.display = "none";
  }
};

// Saat tombol diklik, scroll ke atas dengan smooth
backToTopButton.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});