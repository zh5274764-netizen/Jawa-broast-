const menuItems = [
  { name: "Jawa Broast", price: "Rs 250+", category: "popular", image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=85" },
  { name: "Chicken Karahi", price: "Rs 900+", category: "grill", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85" },
  { name: "Smoky Tikka", price: "Rs 800+", category: "grill", image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=900&q=85" },
  { name: "Zinger Burger", price: "Rs 320", category: "fast", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85" },
  { name: "Loaded Pizza", price: "Rs 1,450+", category: "fast", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85" },
  { name: "Chicken Shawarma", price: "Rs 200+", category: "fast", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=85" }
];

const fullMenu = [
  ["Chicken karahi", "Rs 900 / 1,800"],
  ["Mutton karahi", "Rs 2,200 / 4,200"],
  ["Chicken tikka", "Rs 800"],
  ["Malai boti", "Rs 1,600"],
  ["Chicken biryani", "Rs 350 / 600"],
  ["Raan steam roast", "Rs 4,200"],
  ["Zinger burger", "Rs 320"],
  ["Double decker burger", "Rs 500"],
  ["Chicken shawarma", "Rs 200"],
  ["Chicken roll", "Rs 250"],
  ["Small tikka pizza", "Rs 1,450"],
  ["Large tandoori pizza", "Rs 3,500"],
  ["Regular fries", "Rs 200"],
  ["Club sandwich", "Rs 400"],
  ["Chicken nuggets", "Rs 550"],
  ["Fresh lime", "Rs 80"]
];

const menuGrid = document.querySelector("#menuGrid");
const menuList = document.querySelector("#menuList");

function renderCards(category = "popular") {
  let items = menuItems;
  if (category !== "popular") {
    items = menuItems.filter(item => item.category === category);
  }
  menuGrid.innerHTML = items.slice(0, 6).map(item => `
    <article class="menu-card">
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-card-content">
        <h3>${item.name}</h3>
        <div><strong>${item.price}</strong></div>
      </div>
    </article>
  `).join("");
}

function renderFullMenu() {
  menuList.innerHTML = fullMenu.map(([name, price]) => `
    <div class="menu-row"><span>${name}</span><strong>${price}</strong></div>
  `).join("");
}

document.querySelectorAll(".category-tabs button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-tabs button").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    renderCards(button.dataset.category);
  });
});

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll('.nav a').forEach(a => a.classList.remove("active"));
    link.classList.add("active");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderCards();
renderFullMenu();
