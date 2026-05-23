document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phoneNumber = document.getElementById("phoneNumber").value;
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value;

  const yourWhatsApp = "254769835302";

  const text = `
🔥 New Barber Booking

Name: ${name}
Client Phone: ${phoneNumber}
Service: ${service}
Message: ${message}
`;

  const url = `https://wa.me/${yourWhatsApp}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank");
});
let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 2500);