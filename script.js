// Combo Jalyuzi - Qaraqalpaqsha Minimalist Frontend Skriptleri

// Kalkulyator halatı (State)
const state = {
  currentType: 'combo',
  currentTypeName: 'Combo (Kún & Tún)',
  pricePerSqM: 130000,
  qty: 1
};

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initZebraSimulator();
  initCalculator();
});

/* ================= MOBIL MENYU ================= */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('.mobile-link');

  if (btn && menu) {
    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.add('hidden');
      });
    });
  }
}

/* ================= ZEBRA (KÚN & TÚN) SIMULYATORI ================= */
function initZebraSimulator() {
  const slider = document.getElementById('zebra-slider');
  const stripes = document.getElementById('sliding-stripes');

  if (!slider || !stripes) return;

  slider.addEventListener('input', (e) => {
    updateZebraView(e.target.value);
  });
}

function updateZebraView(value) {
  const stripes = document.getElementById('sliding-stripes');
  const ambient = document.getElementById('room-ambient');
  const label = document.getElementById('simulator-mode-label');
  const desc = document.getElementById('simulator-mode-desc');

  if (!stripes || !ambient) return;

  // Vertikal jıljıtıw (0 - 18px)
  const offset = (value / 100) * 18;
  stripes.style.transform = `translateY(${offset}px)`;

  // Qarańǵılatıw dárejesi
  const darkness = 0.15 + (value / 100) * 0.78;
  ambient.style.backgroundColor = `rgba(28, 25, 23, ${darkness})`;

  if (label && desc) {
    if (value < 30) {
      label.textContent = '☀️ Kún (Kúndizgi jaqtılıq)';
      label.className = 'text-amber-600 font-semibold';
      desc.textContent = 'Jaqtılıq tolıq ótiwde: bólmege tábiyǵıy kún nurı túsip, sırtqı kórinis anıq kórinedi.';
    } else if (value < 75) {
      label.textContent = '⛅ Yarım jaqtılıq (Jumsaq súzgi)';
      label.className = 'text-stone-700 font-semibold';
      desc.textContent = 'Jumsaq jaqtılıq: kúnniń kózdi shaǵılıstıratuǵın nurları tosılıp, bólmede jaǵımlı atmosfera saqlanadı.';
    } else {
      label.textContent = '🌙 Tún (100% Qarańǵılıq hám tınıshlıq)';
      label.className = 'text-stone-950 font-semibold';
      desc.textContent = 'Tolıq jabıq rejim: bólme tolıq qarańǵılanadı, sırttan hesh nárse kórinbeydi. Uyqı hám dem alıw ushın qolaylı.';
    }
  }
}

function setZebraPreset(val) {
  const slider = document.getElementById('zebra-slider');
  if (slider) {
    slider.value = val;
    updateZebraView(val);
  }
}

/* ================= JANLI BAHA KALKULYATORI ================= */
function initCalculator() {
  const widthInput = document.getElementById('calc-width');
  const heightInput = document.getElementById('calc-height');

  if (widthInput && heightInput) {
    widthInput.addEventListener('input', calculateTotal);
    heightInput.addEventListener('input', calculateTotal);
  }

  calculateTotal();
}

function selectCalcType(type, price, event) {
  state.currentType = type;
  state.pricePerSqM = price;

  const names = {
    combo: 'Combo (Kún & Tún)',
    zebra: 'Combo (Kún & Tún)',
    dikiy: 'Dikiy (Vertikal) jalyuzi',
    vertical: 'Dikiy (Vertikal) jalyuzi',
    plice: 'Plice (Plisse) jalyuzi',
    horizontal: 'Plice (Plisse) jalyuzi'
  };
  state.currentTypeName = names[type] || type;

  // Aktiv túyme jaǵdayı
  const buttons = document.querySelectorAll('.calc-type-btn');
  buttons.forEach(btn => btn.classList.remove('active'));

  const clickedBtn = event ? event.currentTarget : null;
  if (clickedBtn) {
    clickedBtn.classList.add('active');
  }

  calculateTotal();
}

function adjustQty(change) {
  const qtyInput = document.getElementById('calc-qty');
  let current = parseInt(qtyInput.value) || 1;
  current += change;
  if (current < 1) current = 1;
  if (current > 50) current = 50;

  qtyInput.value = current;
  state.qty = current;
  calculateTotal();
}

function calculateTotal() {
  const widthEl = document.getElementById('calc-width');
  const heightEl = document.getElementById('calc-height');
  if (!widthEl || !heightEl) return;

  const width = parseFloat(widthEl.value) || 0;
  const height = parseFloat(heightEl.value) || 0;
  const qty = state.qty || 1;

  // Kvadrat metr (jalyuzilerde standart minimum 1.0 kv.m)
  let singleArea = (width * height) / 10000;
  if (singleArea < 1.0) singleArea = 1.0;

  const totalArea = singleArea * qty;
  const totalPrice = Math.round(totalArea * state.pricePerSqM);

  // UI kórsetkishlerin jańalaw
  const summaryType = document.getElementById('summary-type');
  const summaryArea = document.getElementById('summary-area');
  const summaryQty = document.getElementById('summary-qty');
  const calcTotal = document.getElementById('calc-total');

  if (summaryType) summaryType.textContent = state.currentTypeName;
  if (summaryArea) summaryArea.textContent = totalArea.toFixed(2) + ' kv.m';
  if (summaryQty) summaryQty.textContent = qty + ' dana';
  if (calcTotal) calcTotal.textContent = formatPrice(totalPrice) + ' sum';
}

function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function prefillCalculator(type) {
  const btnIndex = { combo: 0, zebra: 0, dikiy: 1, vertical: 1, plice: 2, horizontal: 2 };
  const buttons = document.querySelectorAll('.calc-type-btn');

  if (buttons && buttons[btnIndex[type]]) {
    buttons[btnIndex[type]].click();
  }

  const calcElem = document.getElementById('calculator');
  if (calcElem) {
    calcElem.scrollIntoView({ behavior: 'smooth' });
  }
}

function applyCalculatedToOrder() {
  const width = document.getElementById('calc-width').value;
  const height = document.getElementById('calc-height').value;
  const qty = state.qty;
  const typeName = state.currentTypeName;
  const total = document.getElementById('calc-total').textContent;

  // Buyırtpa formasın toltırıw
  const orderTypeSelect = document.getElementById('order-blind-type');
  const notesTextarea = document.getElementById('order-notes');

  if (orderTypeSelect) {
    if (state.currentType === 'combo' || state.currentType === 'zebra') orderTypeSelect.value = 'Combo (Kún & Tún)';
    else if (state.currentType === 'dikiy' || state.currentType === 'vertical') orderTypeSelect.value = 'Dikiy (Vertikal)';
    else if (state.currentType === 'plice' || state.currentType === 'horizontal') orderTypeSelect.value = 'Plice (Plisse)';
  }

  if (notesTextarea) {
    notesTextarea.value = `Kalkulyatorda esaplandı: ${typeName}, ${qty} dana tereze (Eni: ${width}sm, Biyikligi: ${height}sm). Bahası shama menen: ${total}.`;
  }

  // Formaǵa qaray jıljıw
  const contactElem = document.getElementById('contact');
  if (contactElem) {
    contactElem.scrollIntoView({ behavior: 'smooth' });
    const nameInput = document.getElementById('client-name');
    if (nameInput) nameInput.focus();
  }
}

/* ================= BUYIRTPA JIBERIW ================= */
function handleOrderSubmit(event) {
  event.preventDefault();

  const submitBtn = document.getElementById('submit-btn');
  const successAlert = document.getElementById('order-success');
  const form = document.getElementById('order-form');

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <span class="inline-block animate-spin mr-2"><i class="fa-solid fa-circle-notch"></i></span>
      Jiberilmekte...
    `;
  }

  // Jiberiw imitaciyası
  setTimeout(() => {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <span class="material-symbols-outlined text-lg">check_circle</span>
        Biypul ólshewge buyırtpa jiberiw
      `;
    }

    if (successAlert) {
      successAlert.classList.remove('hidden');
      successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    if (form) form.reset();
  }, 700);
}

/* ================= KATALOG MAǴLIWMATLARI (QARAQALPAQSHA) ================= */
// Jańa katalog maǵlıwmatları ushın tayarlanǵan baza
const catalogData = {};

function filterCatalog(category, button) {
  const buttons = document.querySelectorAll('.catalog-filter-btn');
  buttons.forEach(btn => {
    btn.classList.remove('active', 'bg-stone-900', 'text-white', 'shadow-sm');
    btn.classList.add('bg-white', 'text-stone-600', 'border-stone-200');
  });

  if (button) {
    button.classList.add('active', 'bg-stone-900', 'text-white', 'shadow-sm');
    button.classList.remove('bg-white', 'text-stone-600', 'border-stone-200');
  }

  const cards = document.querySelectorAll('.catalog-card');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category') || '';
    if (category === 'all' || cardCat.includes(category)) {
      card.classList.remove('hidden');
      card.classList.add('flex');
    } else {
      card.classList.add('hidden');
      card.classList.remove('flex');
    }
  });
}

function openCatalogModal(id) {
  const item = catalogData[id];
  if (!item) return;

  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalArtikul = document.getElementById('modal-artikul');
  const modalOrigin = document.getElementById('modal-origin');
  const modalLight = document.getElementById('modal-light');
  const modalDesc = document.getElementById('modal-desc');
  const modalMaterial = document.getElementById('modal-material');
  const modalColors = document.getElementById('modal-colors');
  const modalPrice = document.getElementById('modal-price');

  if (modalImg) modalImg.src = item.img;
  if (modalTitle) modalTitle.textContent = item.title;
  if (modalArtikul) modalArtikul.textContent = item.artikul;
  if (modalOrigin) modalOrigin.textContent = item.origin;
  if (modalLight) modalLight.textContent = item.light;
  if (modalDesc) modalDesc.textContent = item.desc;
  if (modalMaterial) modalMaterial.textContent = item.material;
  if (modalColors) modalColors.textContent = item.colors;
  if (modalPrice) modalPrice.textContent = item.price;

  const orderBtn = document.getElementById('modal-order-btn');
  if (orderBtn) {
    orderBtn.onclick = () => {
      closeCatalogModal();
      orderFromCatalog(item.title, item.price);
    };
  }

  const modal = document.getElementById('catalog-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeCatalogModal() {
  const modal = document.getElementById('catalog-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCatalogModal();
});

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('catalog-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCatalogModal();
    });
  }
});

function orderFromCatalog(productTitle, price) {
  const select = document.getElementById('order-blind-type');
  const notes = document.getElementById('order-notes');

  if (select) {
    if (productTitle.toLowerCase().includes('combo')) select.value = 'Combo (Kún & Tún)';
    else if (productTitle.toLowerCase().includes('dikiy')) select.value = 'Dikiy (Vertikal)';
    else if (productTitle.toLowerCase().includes('plice')) select.value = 'Plice (Plisse)';
  }

  if (notes) {
    notes.value = `Katalogtan tańlandı: ${productTitle} (Bahası: ${price}). Ólshewge sheber shaqıraman.`;
  }

  const contactElem = document.getElementById('contact');
  if (contactElem) {
    contactElem.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const nameInput = document.getElementById('client-name');
      if (nameInput) nameInput.focus();
    }, 400);
  }
}

function requestCatalogVisit() {
  const notes = document.getElementById('order-notes');
  if (notes) {
    notes.value = 'Úyge 200+ mata úlgileri bar tolıq qaǵaz katalog penen sheberdi biypul shaqıraman.';
  }
  const contactElem = document.getElementById('contact');
  if (contactElem) {
    contactElem.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const nameInput = document.getElementById('client-name');
      if (nameInput) nameInput.focus();
    }, 400);
  }
}
