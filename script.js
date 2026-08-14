const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const dailyMenus = [
  [
    {
      name: 'Sopa de lentejas',
      description: 'Con zanahoria, papa y hierbas frescas.',
      price: '$ 12.00',
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Pollo al horno',
      description: 'Acompañado de arroz y ensalada fresca.',
      price: '$ 18.50',
      image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Bistec con papas',
      description: 'Cocido al punto con salsa casera de la casa.',
      price: '$ 21.00',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80'
    }
  ],
  [
    {
      name: 'Caldo de gallina',
      description: 'Con vegetales y fideos caseros.',
      price: '$ 11.50',
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Pescado a la plancha',
      description: 'Con limón, perejil y arroz de temporada.',
      price: '$ 22.00',
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Canelones de ricota',
      description: 'Salsa de tomate y queso gratinado.',
      price: '$ 17.50',
      image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=900&q=80'
    }
  ],
  [
    {
      name: 'Ensalada mixta',
      description: 'Con aguacate, tomate y aderezo casero.',
      price: '$ 10.00',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Churrasco grill',
      description: 'Con papas fritas y salsa chimichurri.',
      price: '$ 24.00',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Pasta al pesto',
      description: 'Con albahaca, ajo y queso parmesano.',
      price: '$ 16.50',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80'
    }
  ]
];

const dayLabel = document.getElementById('dayLabel');
const dailyMenuList = document.getElementById('dailyMenuList');
const changeMenuBtn = document.getElementById('changeMenuBtn');

let currentMenuIndex = 0;

function renderDailyMenu() {
  const menu = dailyMenus[currentMenuIndex % dailyMenus.length];

  if (dayLabel) {
    const dayNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    const today = new Date().getDay();
    const selectedDay = today === 0 ? 6 : today - 1;
    dayLabel.textContent = dayNames[selectedDay];
  }

  if (dailyMenuList) {
    dailyMenuList.innerHTML = menu
      .map(
        (item) => `
          <article class="menu-item-row">
            <img class="menu-item-row-image" src="${item.image}" alt="${item.name}" />
            <div class="menu-item-row-copy">
              <h4>${item.name}</h4>
              <p>${item.description}</p>
            </div>
            <div class="price">${item.price}</div>
          </article>
        `
      )
      .join('');
  }
}

if (changeMenuBtn) {
  changeMenuBtn.addEventListener('click', () => {
    currentMenuIndex += 1;
    renderDailyMenu();
  });
}

const slides = Array.from(document.querySelectorAll('.gallery-slide'));
let slideIndex = 0;

if (slides.length > 0) {
  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
  };

  setInterval(() => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
  }, 3000);

  showSlide(slideIndex);
}

renderDailyMenu();
