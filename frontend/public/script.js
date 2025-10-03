document.addEventListener("DOMContentLoaded", () => {
  const dropdown = document.querySelector(".dropdown");
  const arrow = dropdown.querySelector(".arrow");
  const dropdownContent = dropdown.querySelector(".dropdown-content");

  dropdown.addEventListener("click", (e) => {
    e.preventDefault();
    const isVisible = dropdownContent.style.display === "block";

    dropdownContent.style.display = isVisible ? "none" : "block";
    arrow.textContent = isVisible ? "⬆" : "⬇";
  });

  // Biar dropdown hilang pas klik di luar
  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
      dropdownContent.style.display = "none";
      arrow.textContent = "⬇";
    }
  });

  
});

