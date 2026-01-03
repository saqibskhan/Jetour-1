// Page Navigation
const navLinks = document.querySelectorAll(".nav-link")
const pages = document.querySelectorAll(".page")

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    const pageName = link.getAttribute("data-page")
    goToPage(pageName)
  })
})

function goToPage(pageName) {
  // Remove active class from all pages and links
  pages.forEach((page) => page.classList.remove("active"))
  navLinks.forEach((link) => link.classList.remove("active"))

  // Add active class to selected page and link
  const selectedPage = document.getElementById(pageName)
  if (selectedPage) {
    selectedPage.classList.add("active")
  }

  // Update active nav link
  const activeLink = document.querySelector(`[data-page="${pageName}"]`)
  if (activeLink) {
    activeLink.classList.add("active")
  }

  // Scroll to top
  window.scrollTo(0, 0)
}

// Vehicle Carousel
const vehicles = [
  { name: "JETOUR T1", image: "/black-suv-side-view.jpg" },
  { name: "JETOUR DASHING (2WD)", image: "/blue-suv-side-view.jpg" },
  { name: "JETOUR T2 I-DM (2WD)", image: "/silver-suv-side-view.jpg" },
  { name: "JETOUR X70 PLUS", image: "/red-suv-side-view.jpg" },
  { name: "JETOUR T2 (4WD)", image: "/dark-suv-side-view.jpg" },
  { name: "JETOUR X70FL", image: "/green-suv-side-view.jpg" },
  { name: "JETOUR X90 PLUS", image: "/white-suv-side-view.jpg" },
  { name: "JETOUR X50", image: "/gold-suv-side-view.jpg" },
]

let currentVehicleIndex = 0

const vehicleItems = document.querySelectorAll(".vehicle-item")
vehicleItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentVehicleIndex = index
    updateVehicleDisplay()
  })
})

function updateVehicleDisplay() {
  const vehicle = vehicles[currentVehicleIndex]
  document.getElementById("vehicleImage").src = vehicle.image

  // Update active item
  vehicleItems.forEach((item, index) => {
    item.classList.remove("active")
    if (index === currentVehicleIndex) {
      item.classList.add("active")
    }
  })
}

document.getElementById("prevBtn").addEventListener("click", () => {
  currentVehicleIndex = (currentVehicleIndex - 1 + vehicles.length) % vehicles.length
  updateVehicleDisplay()
})

document.getElementById("nextBtn").addEventListener("click", () => {
  currentVehicleIndex = (currentVehicleIndex + 1) % vehicles.length
  updateVehicleDisplay()
})

// Vehicle Details Page
const detailVehicles = [
  {
    name: "Lite Off-Road SUV",
    specs: { length: "4705 mm", width: "1967 mm", height: "1843 mm" },
    image: "/turquoise-suv-luxury.jpg",
  },
  {
    name: "Premium City SUV",
    specs: { length: "4500 mm", width: "1850 mm", height: "1750 mm" },
    image: "/black-suv-luxury.jpg",
  },
  {
    name: "Adventure X90",
    specs: { length: "4800 mm", width: "1950 mm", height: "1900 mm" },
    image: "/white-suv-luxury.jpg",
  },
]

let currentDetailIndex = 0

document.getElementById("detailPrevBtn")?.addEventListener("click", () => {
  currentDetailIndex = (currentDetailIndex - 1 + detailVehicles.length) % detailVehicles.length
  updateDetailDisplay()
})

document.getElementById("detailNextBtn")?.addEventListener("click", () => {
  currentDetailIndex = (currentDetailIndex + 1) % detailVehicles.length
  updateDetailDisplay()
})

function updateDetailDisplay() {
  const vehicle = detailVehicles[currentDetailIndex]
  document.getElementById("detailVehicleName").textContent = vehicle.name
  document.getElementById("detailVehicleImage").src = vehicle.image

  // Update specs
  const specs = document.querySelectorAll(".spec-item")
  const specValues = Object.values(vehicle.specs)
  const specLabels = ["Length", "Width", "Height"]

  specs.forEach((spec, index) => {
    spec.querySelector(".spec-value").textContent = specValues[index]
    spec.querySelector(".spec-label").textContent = specLabels[index]
  })
}

// Contact Form
const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    alert("Thank you for contacting us! We will get back to you soon.")
    contactForm.reset()
  })
}

// Initialize
updateVehicleDisplay()
