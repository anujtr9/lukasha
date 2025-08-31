// Animate service cards on scroll
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".service-card").forEach((card, i) => {
  gsap.to(card, {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: i * 0.01,
    ease: "power3.out",
    scrollTrigger: {
      trigger: card,
      start: "top 75%", // when card is 85% in viewport
      toggleActions: "play none none none"
    }
  });
});



// About section animations
gsap.registerPlugin(ScrollTrigger);

// Left image animation
gsap.to(".about-img img", {
  opacity: 1,
  x: 0,
  duration: 1.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 80%",
  }
});

// Right content animation
gsap.to(".about-content", {
  opacity: 1,
  x: 0,
  duration: 1.2,
  ease: "power3.out",
  delay: 0.2,
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 80%",
  }
});


// Contact section animations
gsap.registerPlugin(ScrollTrigger);

// Left contact info
gsap.to(".contact-info", {
  opacity: 1,
  x: 0,
  duration: 1.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".contact-section",
    start: "top 80%",
  }
});

// Right form
gsap.to(".contact-form", {
  opacity: 1,
  x: 0,
  duration: 1.2,
  ease: "power3.out",
  delay: 0.2,
  scrollTrigger: {
    trigger: ".contact-section",
    start: "top 80%",
  }
});


// <!-- EmailJS + Validation -->


(function () {
  emailjs.init("ezOYTFFLelk6h8WXc"); // replace with your EmailJS public key
})();

const form = document.getElementById("contact-form");
const submitBtn = form.querySelector("button");

function showToast(message, type) {
  const toastContainer = document.getElementById("toast");
  const toast = document.createElement("div");
  toast.className = `toast-message ${type}`;
  toast.innerText = message;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Get form values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let message = document.getElementById("message").value.trim();

  // Regex validation
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let phoneRegex = /^[0-9]{10}$/;

  if (!emailRegex.test(email)) {
    showToast("❌ Please enter a valid email.", "toast-error");
    return;
  }
  if (phone && !phoneRegex.test(phone)) {
    showToast("❌ Phone must be 10 digits.", "toast-error");
    return;
  }

  // Disable button
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  // Send EmailJS
  emailjs.send("service_5ufaxil", "template_47ji83b", {
    form_name: name,
    form_email: email,
    phone: phone || "Not provided",
    message: message
  })
    .then(() => {
      showToast("✅ Message sent successfully!", "toast-success");
      form.reset();


      // Auto-reply
      emailjs.send("service_5ufaxil", "template_5vjb44m", {
        form_name: name,
        form_email: email,
        phone: phone || "Not provided",
        message: message
      });
    }, (err) => {
        showToast("❌ Failed to send. Try again.", "toast-error");
        console.error(err);
      })
    .finally(() => {
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }, 2000);
    });
});





  gsap.registerPlugin(ScrollTrigger);

  // Scroll animation
  gsap.from(".contact-card", {
    scrollTrigger: {
      trigger: ".contact-info",
      start: "top 80%",
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.3
  });

  // Hover animation with GSAP
  document.querySelectorAll(".contact-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, { scale: 1.08, duration: 0.3 });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, { scale: 1, duration: 0.3 });
    });
  });

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");

// Mobile menu toggle
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu when link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Close when clicking outside
document.addEventListener("click", (e) => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
    navLinks.classList.remove("active");
  }
});



// .................cursor
// About section animations
gsap.registerPlugin(ScrollTrigger);

// Left image animation
gsap.to(".about-img img", {
  opacity: 1,
  x: 0,
  duration: 1.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".about-section..."
  }
})

// About section animations
gsap.to(".about-img img", {
  opacity: 1,
  x: 0,
  duration: 1.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 80%", // starts animation when section comes into view
    toggleActions: "play none none none"
  }
});

// Right content animation
gsap.to(".about-content", {
  opacity: 1,
  x: 0,
  duration: 1.2,
  ease: "power3.out",
  delay: 0.3,
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});




