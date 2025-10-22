// Smooth scroll to section
function scrollToSection(id) {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: "smooth" })
  }
}

// Update active nav link on scroll
const navLinks = document.querySelectorAll(".nav-link")
const sections = document.querySelectorAll(".section")

window.addEventListener("scroll", () => {
  let current = ""

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight

    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active")
    }
  })
})

// Mobile menu toggle
const hamburger = document.querySelector(".hamburger")
const navMenu = document.querySelector(".nav-menu")

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex"
  })

  // Close menu when link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.style.display = "none"
    })
  })
}

// Contact form handling
const contactForm = document.getElementById("contactForm")
const formMessage = document.getElementById("formMessage")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const formData = new FormData(contactForm)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    }

    console.log("Form submitted:", data)

    // Show success message
    formMessage.textContent = "Message Sent!"
    formMessage.style.color = "#C4956D"

    // Reset form
    contactForm.reset()

    // Clear message after 3 seconds
    setTimeout(() => {
      formMessage.textContent = ""
    }, 3000)
  })
}

// Add smooth scroll behavior for all nav links
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    const targetId = link.getAttribute("href").slice(1)
    scrollToSection(targetId)
  })
})
