/**
 * Zelmora - Premium Ladies Fashion & Luxury Suits
 * Central Product Catalog, Live Stock Engine & Order Flow
 * WhatsApp Order Line: +92 323 2974451
 */

// -------------------------------------------------------------
// 1. CENTRAL PRODUCT REGISTRY
// -------------------------------------------------------------
window.ZELMORA_PRODUCTS = [
  {
    id: "zara",
    page: "zara.html",
    name: "Zara Velvet Embroidered Winter Suit",
    category: "winter",
    price: 4500,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
    description: "Exquisite 3-piece heavy embroidered micro velvet suit featuring handcrafted tilla and zari work on neckline, daman and sleeves with pure silk dupatta and dyed trouser.",
    fabric: "Premium Micro Velvet 9000 with Silk Dupatta",
    size: "Unstitched (Includes 3.5m Shirt, 2.5m Trouser, 2.5m Dupatta)",
    newArrival: true,
    highlights: ["Hand-crafted Zari Work", "Pure Silk Dupatta", "Rich Winter Dye", "Export Quality"]
  },
  {
    id: "ayesha",
    page: "ayesha.html",
    name: "Ayesha Chiffon Festive Luxury Suit",
    category: "summer",
    price: 5200,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80",
    description: "Graceful pastel pure crinkle chiffon 3-piece luxury ensemble with sequin embellishments, organza border work and matching embroidered chiffon dupatta.",
    fabric: "Pure Crinkle Chiffon with Raw Silk Trouser",
    size: "Unstitched 3-Piece Luxury Ensemble",
    newArrival: true,
    highlights: ["Crinkle Chiffon", "Organza Border Patch", "Sequin Detailing", "Festive Edition"]
  },
  {
    id: "maria",
    page: "maria.html",
    name: "Maria Jacquard Formal Evening Suit",
    category: "winter",
    price: 5800,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80",
    description: "Opulent woven jacquard formal suit with metallic threading, embroidered neckline patch, jacquard shawl with tassel finishes, and tailored cambric trouser.",
    fabric: "Royal Woven Jacquard with Heavy Jacquard Shawl",
    size: "Unstitched 3-Piece Standard Cut",
    newArrival: false,
    highlights: ["Metallic Gold Weave", "Heavy Winter Shawl", "Cambric Trouser", "Formal Wear"]
  },
  {
    id: "sana",
    page: "sana.html",
    name: "Sana Lawn Digital Printed 3-Piece",
    category: "summer",
    price: 3400,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
    description: "Vibrant breathable premium Swiss lawn 3-piece suit featuring high-definition floral prints, embroidered neckline organza patti, and lightweight voil dupatta.",
    fabric: "100% Super Fine Swiss Lawn with Voil Dupatta",
    size: "Unstitched 3-Piece with Extra Border Lace",
    newArrival: false,
    highlights: ["100% Swiss Lawn", "Breathable Voil Dupatta", "HD Floral Art", "Organza Lace Included"]
  },
  {
    id: "kayseria",
    page: "kayseria.html",
    name: "Kayseria Pashmina Woolen Shawl Suit",
    category: "winter",
    price: 6200,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80",
    description: "Traditional Kashmiri style embroidered winter karandi shirt with an ultra-warm reversible digital printed pashmina woolen shawl.",
    fabric: "Winter Karandi Shirt & Trouser with Pashmina Wool Shawl",
    size: "Unstitched 3-Piece Warm Winter Collection",
    newArrival: true,
    highlights: ["Pashmina Wool Shawl", "Kashmiri Motifs", "Warm Karandi Base", "Reversible Shawl Design"]
  },
  {
    id: "khaadi",
    page: "khaadi.html",
    name: "Khaadi Pure Cotton Hand-Loom Suit",
    category: "summer",
    price: 3800,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    description: "Timeless artisanal textured cotton hand-loom suit with subtle thread embroidery, handcrafted wooden button accessories, and cotton net dupatta.",
    fabric: "Pure Organic Handloom Cotton with Net Dupatta",
    size: "Unstitched 3-Piece Standard Cut",
    newArrival: false,
    highlights: ["Organic Cotton Handloom", "Textured Weave", "Handmade Buttons", "Net Dupatta"]
  },
  {
    id: "noor",
    page: "noor.html",
    name: "Noor Embroidered Organza Luxury Edition",
    category: "summer",
    price: 6500,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    description: "Celebratory formal luxury organza suit with hand-embellished pearls, cutwork daman, embroidered sleeves, slip lining included, and scalloped organza dupatta.",
    fabric: "Pure Korean Organza with Dyed Grip Silk Slip & Trouser",
    size: "Unstitched 3-Piece (Includes Inner Slip)",
    newArrival: true,
    highlights: ["Hand-sewn Pearls", "Laser Cutwork Daman", "Includes Grip Silk Slip", "Scalloped Dupatta"]
  },
  {
    id: "bareeze",
    page: "bareeze.html",
    name: "Bareeze Royal Karandi Embroidered Suit",
    category: "winter",
    price: 7200,
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80",
    description: "Heavily thread-embroidered winter karandi shirt featuring intricate flora motifs across entire front panel, accompanied by embroidered karandi shawl.",
    fabric: "Finest Export Quality Warm Karandi with Embroidered Shawl",
    size: "Unstitched 3-Piece Heavy Formal Cut",
    newArrival: true,
    highlights: ["All-Over Thread Embroidery", "Winter Warmth Karandi", "Matched Shawl", "Royal Luxury"]
  }
];

// WhatsApp Target Number (+92 Pakistan country code)
window.ZELMORA_WHATSAPP_NUMBER = "923232974451";

// Live stock cache
window.ZELMORA_STOCK = {};

// -------------------------------------------------------------
// 2. LIVE STOCK FETCHING & SYNC
// -------------------------------------------------------------
async function fetchLiveStock() {
  try {
    const res = await fetch("/api/stock");
    if (res.ok) {
      const data = await res.json();
      window.ZELMORA_STOCK = data.stock || {};
      updateAllStockElementsInDOM();
    }
  } catch (err) {
    console.warn("Could not fetch latest stock from server. Fallback to default.", err);
  }
}

function getProductStock(productId) {
  if (window.ZELMORA_STOCK[productId] !== undefined) {
    return window.ZELMORA_STOCK[productId];
  }
  return 5; // sensible fallback
}

// -------------------------------------------------------------
// 3. PRODUCT CARD BUILDER
// -------------------------------------------------------------
function createProductCardHTML(product) {
  const stock = getProductStock(product.id);
  const isOutOfStock = stock <= 0;

  const stockBadgeHTML = isOutOfStock
    ? `<span class="text-[9px] text-[#E74C3C] font-bold flex items-center bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E5E5E5] shadow-xs"><span class="w-1.5 h-1.5 bg-[#E74C3C] rounded-full mr-1.5"></span> SOLD OUT</span>`
    : `<span class="text-[9px] text-[#27AE60] font-bold flex items-center bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E5E5E5] shadow-xs"><span class="w-1.5 h-1.5 bg-[#27AE60] rounded-full mr-1.5"></span> IN STOCK (${stock})</span>`;

  const newBadgeHTML = product.newArrival
    ? `<span class="bg-[#000] text-white text-[9px] px-2.5 py-1 uppercase tracking-widest font-bold rounded-xs shadow-xs">New Arrival</span>`
    : "";

  const categoryLabel = product.category === "winter" ? "Winter Collection" : "Summer Collection";

  return `
    <article id="product-card-${product.id}" class="group relative flex flex-col bg-white border border-[#E5E5E5] hover:border-[#D4AF37]/60 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 ${isOutOfStock ? "opacity-75" : ""}">
      <!-- Image Container -->
      <div class="aspect-3/4 bg-[#EEE] overflow-hidden relative border-b border-[#F0F0F0]">
        <a href="${product.page}" class="block w-full h-full">
          <img 
            id="product-img-${product.id}"
            src="${product.image}" 
            alt="${product.name} - Zelmora Ladies Fashion" 
            loading="lazy"
            class="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 ${isOutOfStock ? "grayscale contrast-125 brightness-90" : ""}"
          />
        </a>

        <!-- Badges Overlay -->
        <div class="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          ${newBadgeHTML}
          <span class="inline-block px-2 py-0.5 rounded-xs text-[10px] font-semibold tracking-wider bg-black/75 backdrop-blur-xs text-white uppercase">${product.category}</span>
        </div>

        <div class="absolute top-3 right-3 z-10">
          ${stockBadgeHTML}
        </div>

        ${isOutOfStock ? `
          <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
            <span class="px-4 py-2 bg-black text-[#E74C3C] border border-[#E74C3C]/60 rounded-md text-[10px] font-bold uppercase tracking-widest shadow-xl">
              SOLD OUT
            </span>
          </div>
        ` : ""}
      </div>

      <!-- Card Body -->
      <div class="flex flex-col flex-1 p-4.5 sm:p-5">
        <div class="flex justify-between items-start">
          <div class="flex-1 pr-2">
            <p class="text-[10px] text-[#999] uppercase tracking-widest mb-1 font-semibold">
              ${categoryLabel}
            </p>
            <h4 class="text-sm font-semibold text-[#1A1A1A] line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
              <a href="${product.page}">${product.name}</a>
            </h4>
          </div>
          <p class="text-sm font-serif font-bold text-[#1A1A1A] whitespace-nowrap">
            Rs. ${product.price.toLocaleString()}
          </p>
        </div>

        <p class="text-xs text-[#666] line-clamp-2 mt-2 mb-3 leading-relaxed">
          ${product.fabric}
        </p>

        <!-- Stock Indicator Row -->
        <div class="mt-auto pt-3 border-t border-[#F0F0F0] flex items-center justify-between">
          <span class="text-[10px] ${isOutOfStock ? "text-[#E74C3C]" : "text-[#27AE60]"} font-bold flex items-center">
            <span class="w-1.5 h-1.5 ${isOutOfStock ? "bg-[#E74C3C]" : "bg-[#27AE60]"} rounded-full mr-1.5"></span>
            ${isOutOfStock ? "SOLD OUT" : `IN STOCK (${stock})`}
          </span>
          <a href="${product.page}" class="text-[10px] underline underline-offset-4 tracking-widest font-bold uppercase text-[#1A1A1A] hover:text-[#D4AF37] transition-colors">
            View Details
          </a>
        </div>

        <!-- Action Order Button -->
        <div class="mt-3">
          <button 
            id="order-btn-${product.id}"
            onclick="openOrderModal('${product.id}')"
            ${isOutOfStock ? "disabled" : ""}
            class="w-full py-2.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
              isOutOfStock
                ? "bg-[#E5E5E5] text-[#999] cursor-not-allowed"
                : "bg-[#000] hover:bg-[#333] text-white shadow-xs hover:shadow-md cursor-pointer flex items-center justify-center gap-1.5"
            }"
          >
            ${isOutOfStock ? "Unavailable" : `<svg class="w-3.5 h-3.5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.531 1.77.82 2.796.821 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.488-.482-4.949-1.32l-5.051 1.384 1.385-5.053c-.838-1.461-1.32-3.147-1.32-4.949 0-5.514 4.486-10 10-10s10 4.486 10 10z"/></svg> Order on WhatsApp`}
          </button>
        </div>
      </div>
    </article>
  `;
}

// -------------------------------------------------------------
// 4. RENDER GRIDS ON INDEX.HTML
// -------------------------------------------------------------
function renderProductSections(searchQuery = "", categoryFilter = "all") {
  const allGrid = document.getElementById("all-products-grid");
  const summerGrid = document.getElementById("summer-grid");
  const winterGrid = document.getElementById("winter-grid");
  const newArrivalsGrid = document.getElementById("new-arrivals-grid");

  let filtered = [...window.ZELMORA_PRODUCTS];

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  if (categoryFilter !== "all") {
    if (categoryFilter === "new") {
      filtered = filtered.filter(p => p.newArrival);
    } else {
      filtered = filtered.filter(p => p.category === categoryFilter);
    }
  }

  // Render All Products Grid
  if (allGrid) {
    if (filtered.length === 0) {
      allGrid.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-stone-100 text-stone-400 mb-3">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <p class="text-base font-medium text-stone-800">No products found matching your search</p>
          <p class="text-xs text-stone-500 mt-1">Try searching for "Winter", "Chiffon", "Velvet", or "Lawn"</p>
        </div>
      `;
    } else {
      allGrid.innerHTML = filtered.map(createProductCardHTML).join("");
    }
  }

  // Render Summer Grid
  if (summerGrid) {
    const summerProducts = window.ZELMORA_PRODUCTS.filter(p => p.category === "summer");
    summerGrid.innerHTML = summerProducts.map(createProductCardHTML).join("");
  }

  // Render Winter Grid
  if (winterGrid) {
    const winterProducts = window.ZELMORA_PRODUCTS.filter(p => p.category === "winter");
    winterGrid.innerHTML = winterProducts.map(createProductCardHTML).join("");
  }

  // Render New Arrivals Grid
  if (newArrivalsGrid) {
    const newProducts = window.ZELMORA_PRODUCTS.filter(p => p.newArrival);
    newArrivalsGrid.innerHTML = newProducts.map(createProductCardHTML).join("");
  }
}

// Update existing DOM elements if stock changes in real-time
function updateAllStockElementsInDOM() {
  window.ZELMORA_PRODUCTS.forEach(product => {
    const stock = getProductStock(product.id);
    const isOutOfStock = stock <= 0;

    // Card image grayscale
    const imgEl = document.getElementById(`product-img-${product.id}`);
    if (imgEl) {
      if (isOutOfStock) {
        imgEl.classList.add("grayscale", "contrast-125", "brightness-90");
      } else {
        imgEl.classList.remove("grayscale", "contrast-125", "brightness-90");
      }
    }

    // Card container opacity
    const cardEl = document.getElementById(`product-card-${product.id}`);
    if (cardEl) {
      if (isOutOfStock) {
        cardEl.classList.add("opacity-75");
      } else {
        cardEl.classList.remove("opacity-75");
      }
    }

    // Card order button
    const btnEl = document.getElementById(`order-btn-${product.id}`);
    if (btnEl) {
      btnEl.disabled = isOutOfStock;
      if (isOutOfStock) {
        btnEl.className = "w-full py-2.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-[#E5E5E5] text-[#999] cursor-not-allowed";
        btnEl.innerText = "Unavailable";
      } else {
        btnEl.className = "w-full py-2.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-[#000] hover:bg-[#333] text-white shadow-xs hover:shadow-md cursor-pointer flex items-center justify-center gap-1.5 transition-all";
        btnEl.innerHTML = `<svg class="w-3.5 h-3.5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.531 1.77.82 2.796.821 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.488-.482-4.949-1.32l-5.051 1.384 1.385-5.053c-.838-1.461-1.32-3.147-1.32-4.949 0-5.514 4.486-10 10-10s10 4.486 10 10z"/></svg> Order on WhatsApp`;
      }
    }
  });

  // If on individual product page, update single product stock
  if (window.ZELMORA_CURRENT_PRODUCT_ID) {
    updateIndividualProductPageStock(window.ZELMORA_CURRENT_PRODUCT_ID);
  }
}

// -------------------------------------------------------------
// 5. ORDER MODAL & QUANTITY ENGINE
// -------------------------------------------------------------
let currentOrderState = {
  productId: null,
  quantity: 1,
  maxAvailable: 1
};

window.openOrderModal = function(productId, preferredQty = 1) {
  const product = window.ZELMORA_PRODUCTS.find(p => p.id === productId);
  if (!product) {
    alert("Product not found");
    return;
  }

  const stock = getProductStock(productId);
  if (stock <= 0) {
    alert("Sorry, this product is currently OUT OF STOCK and cannot be ordered.");
    return;
  }

  currentOrderState.productId = productId;
  currentOrderState.maxAvailable = stock;
  currentOrderState.quantity = Math.min(preferredQty, stock);

  // Fill modal fields
  const modal = document.getElementById("order-modal");
  const modalProdName = document.getElementById("modal-product-name");
  const modalProdPrice = document.getElementById("modal-product-price");
  const modalProdImage = document.getElementById("modal-product-image");
  const modalStockLabel = document.getElementById("modal-stock-label");
  const modalQtyDisplay = document.getElementById("modal-qty-display");
  const modalTotalPrice = document.getElementById("modal-total-price");
  const errorBox = document.getElementById("modal-error-box");

  if (errorBox) errorBox.classList.add("hidden");

  if (modalProdName) modalProdName.innerText = product.name;
  if (modalProdPrice) modalProdPrice.innerText = `Rs. ${product.price.toLocaleString()}`;
  if (modalProdImage) modalProdImage.src = product.image;
  if (modalStockLabel) modalStockLabel.innerText = `${stock} items available`;
  if (modalQtyDisplay) modalQtyDisplay.innerText = currentOrderState.quantity;
  if (modalTotalPrice) modalTotalPrice.innerText = `Rs. ${(product.price * currentOrderState.quantity).toLocaleString()}`;

  // Reset order button state
  const submitBtn = document.getElementById("modal-submit-btn");
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.innerHTML = `
      <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.531 1.77.82 2.796.821 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.488-.482-4.949-1.32l-5.051 1.384 1.385-5.053c-.838-1.461-1.32-3.147-1.32-4.949 0-5.514 4.486-10 10-10s10 4.486 10 10z"/></svg>
      Place Order on WhatsApp
    `;
  }

  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }
};

window.closeOrderModal = function() {
  const modal = document.getElementById("order-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "auto";
  }
};

window.changeOrderQuantity = function(delta) {
  const product = window.ZELMORA_PRODUCTS.find(p => p.id === currentOrderState.productId);
  if (!product) return;

  const newQty = currentOrderState.quantity + delta;

  if (newQty < 1) return;

  if (newQty > currentOrderState.maxAvailable) {
    alert(`Only ${currentOrderState.maxAvailable} item${currentOrderState.maxAvailable > 1 ? "s are" : " is"} available.`);
    return;
  }

  currentOrderState.quantity = newQty;

  const modalQtyDisplay = document.getElementById("modal-qty-display");
  const modalTotalPrice = document.getElementById("modal-total-price");

  if (modalQtyDisplay) modalQtyDisplay.innerText = currentOrderState.quantity;
  if (modalTotalPrice) modalTotalPrice.innerText = `Rs. ${(product.price * currentOrderState.quantity).toLocaleString()}`;
};

// Toggle manual area input when "Other" is chosen
window.handleKarachiAreaChange = function() {
  const select = document.getElementById("order-karachi-area");
  const customContainer = document.getElementById("custom-area-container");
  const customInput = document.getElementById("order-custom-area");

  if (select && customContainer) {
    if (select.value === "Other") {
      customContainer.classList.remove("hidden");
      if (customInput) customInput.focus();
    } else {
      customContainer.classList.add("hidden");
    }
  }
};

// -------------------------------------------------------------
// 6. ORDER SUBMISSION & WHATSAPP REDIRECTION
// -------------------------------------------------------------
window.submitZelmoraOrder = async function(e) {
  if (e) e.preventDefault();

  const product = window.ZELMORA_PRODUCTS.find(p => p.id === currentOrderState.productId);
  if (!product) return;

  const nameInput = document.getElementById("order-name");
  const phoneInput = document.getElementById("order-phone");
  const areaSelect = document.getElementById("order-karachi-area");
  const customAreaInput = document.getElementById("order-custom-area");
  const addressInput = document.getElementById("order-address");
  const errorBox = document.getElementById("modal-error-box");
  const submitBtn = document.getElementById("modal-submit-btn");

  const name = nameInput ? nameInput.value.trim() : "";
  const phone = phoneInput ? phoneInput.value.trim() : "";
  let area = areaSelect ? areaSelect.value : "";
  if (area === "Other" && customAreaInput) {
    area = customAreaInput.value.trim();
  }
  const address = addressInput ? addressInput.value.trim() : "";

  // Validation
  if (!name) {
    showModalError("Please enter your full name.");
    return;
  }
  if (!phone || phone.length < 10) {
    showModalError("Please provide a valid Pakistani mobile number (e.g. 0323XXXXXXX).");
    return;
  }
  if (!area) {
    showModalError("Please select or enter your Karachi area.");
    return;
  }
  if (!address || address.length < 5) {
    showModalError("Please provide your complete street/house address for delivery.");
    return;
  }

  // Button loading state
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Validating stock & placing order...
    `;
  }

  try {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity: currentOrderState.quantity,
        customerName: name,
        phone,
        karachiArea: area,
        address
      })
    });

    const data = await res.json();

    if (!res.ok) {
      const errMsg = data.error || "Sorry, this product is no longer available in the selected quantity.";
      showModalError(errMsg);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerText = "Place Order on WhatsApp";
      }
      // Refresh stock from server to stay accurate
      await fetchLiveStock();
      return;
    }

    // Success! Update local stock cache
    if (data.remainingStock !== undefined) {
      window.ZELMORA_STOCK[product.id] = data.remainingStock;
      updateAllStockElementsInDOM();
    }

    const orderId = data.order ? data.order.id : `ZLM-${Math.floor(100000 + Math.random() * 900000)}`;
    const totalAmount = product.price * currentOrderState.quantity;

    // Generate WhatsApp text formatted as required
    const waText = 
`ZELMORA NEW ORDER

Order ID: ${orderId}
Product: ${product.name}
Quantity: ${currentOrderState.quantity}
Price: Rs. ${product.price.toLocaleString()}
Total: Rs. ${totalAmount.toLocaleString()}

Customer Name: ${name}
Phone: ${phone}
Karachi Area: ${area}

Address:
${address}

Please confirm my order.`;

    const encodedMsg = encodeURIComponent(waText);
    const waUrl = `https://wa.me/${window.ZELMORA_WHATSAPP_NUMBER}?text=${encodedMsg}`;

    // Close modal
    window.closeOrderModal();

    // Show Success Modal
    showOrderSuccessNotification({
      orderId,
      productName: product.name,
      quantity: currentOrderState.quantity,
      totalAmount,
      customerName: name,
      waUrl
    });

    // Open WhatsApp automatically
    window.open(waUrl, "_blank");

  } catch (err) {
    console.error("Order submission failed:", err);
    showModalError("Something went wrong with the connection. Please try again.");
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerText = "Place Order on WhatsApp";
    }
  }
};

function showModalError(message) {
  const errorBox = document.getElementById("modal-error-box");
  if (errorBox) {
    errorBox.innerText = message;
    errorBox.classList.remove("hidden");
  } else {
    alert(message);
  }
}

function showOrderSuccessNotification(orderInfo) {
  const modal = document.getElementById("success-modal");
  if (!modal) return;

  const idEl = document.getElementById("success-order-id");
  const prodEl = document.getElementById("success-product");
  const totalEl = document.getElementById("success-total");
  const waLink = document.getElementById("success-wa-btn");

  if (idEl) idEl.innerText = orderInfo.orderId;
  if (prodEl) prodEl.innerText = `${orderInfo.quantity}x ${orderInfo.productName}`;
  if (totalEl) totalEl.innerText = `Rs. ${orderInfo.totalAmount.toLocaleString()}`;
  if (waLink) waLink.href = orderInfo.waUrl;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

window.closeSuccessModal = function() {
  const modal = document.getElementById("success-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
};

// -------------------------------------------------------------
// 7. INDIVIDUAL PRODUCT PAGE INITIALIZER
// -------------------------------------------------------------
function updateIndividualProductPageStock(productId) {
  const product = window.ZELMORA_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const stock = getProductStock(productId);
  const isOutOfStock = stock <= 0;

  const badge = document.getElementById("single-stock-badge");
  const orderBtn = document.getElementById("single-order-btn");
  const mainImg = document.getElementById("single-main-image");
  const qtyInput = document.getElementById("single-qty-input");
  const stockCountSpan = document.getElementById("single-stock-count");

  if (stockCountSpan) {
    stockCountSpan.innerText = isOutOfStock ? "0 (Out of stock)" : `${stock} items available`;
  }

  if (badge) {
    if (isOutOfStock) {
      badge.className = "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E74C3C]/10 text-[#E74C3C] border border-[#E74C3C]/30";
      badge.innerHTML = `<span class="w-1.5 h-1.5 bg-[#E74C3C] rounded-full mr-1.5"></span> OUT OF STOCK`;
    } else {
      badge.className = "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#27AE60]/10 text-[#27AE60] border border-[#27AE60]/30";
      badge.innerHTML = `<span class="w-1.5 h-1.5 bg-[#27AE60] rounded-full mr-1.5"></span> IN STOCK (${stock})`;
    }
  }

  if (mainImg) {
    if (isOutOfStock) {
      mainImg.classList.add("grayscale", "contrast-125", "brightness-90");
    } else {
      mainImg.classList.remove("grayscale", "contrast-125", "brightness-90");
    }
  }

  if (orderBtn) {
    orderBtn.disabled = isOutOfStock;
    if (isOutOfStock) {
      orderBtn.className = "w-full py-3.5 px-6 rounded-lg font-bold tracking-widest uppercase text-xs bg-[#E5E5E5] text-[#999] cursor-not-allowed text-center";
      orderBtn.innerText = "OUT OF STOCK";
    } else {
      orderBtn.className = "w-full py-3.5 px-6 rounded-lg font-bold tracking-widest uppercase text-xs bg-[#000] hover:bg-[#333] text-white shadow-md hover:shadow-lg transition-all cursor-pointer text-center flex items-center justify-center gap-2";
      orderBtn.innerHTML = `
        <svg class="w-4 h-4 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.531 1.77.82 2.796.821 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.488-.482-4.949-1.32l-5.051 1.384 1.385-5.053c-.838-1.461-1.32-3.147-1.32-4.949 0-5.514 4.486-10 10-10s10 4.486 10 10z"/></svg>
        <span>Order on WhatsApp</span>
      `;
    }
  }

  if (qtyInput) {
    qtyInput.max = stock;
    if (isOutOfStock) {
      qtyInput.value = 0;
      qtyInput.disabled = true;
    } else if (parseInt(qtyInput.value, 10) > stock) {
      qtyInput.value = stock;
    }
  }
}

window.changeSingleQuantity = function(delta) {
  if (!window.ZELMORA_CURRENT_PRODUCT_ID) return;
  const stock = getProductStock(window.ZELMORA_CURRENT_PRODUCT_ID);
  if (stock <= 0) return;

  const qtyInput = document.getElementById("single-qty-input");
  if (!qtyInput) return;

  let current = parseInt(qtyInput.value, 10) || 1;
  let next = current + delta;

  if (next < 1) next = 1;
  if (next > stock) {
    alert(`Only ${stock} items are available.`);
    next = stock;
  }

  qtyInput.value = next;
};

window.orderSingleProductNow = function() {
  if (!window.ZELMORA_CURRENT_PRODUCT_ID) return;
  const qtyInput = document.getElementById("single-qty-input");
  const qty = qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1;
  openOrderModal(window.ZELMORA_CURRENT_PRODUCT_ID, qty);
};

// -------------------------------------------------------------
// 8. PAGE INITIALIZATION
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", async () => {
  // 1. Initial stock fetch
  await fetchLiveStock();

  // 2. Setup Index page search & filters if on index.html
  const searchInput = document.getElementById("product-search-input");
  const filterBtns = document.querySelectorAll(".category-filter-btn");

  let activeCategory = "all";
  let activeQuery = "";

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      activeQuery = e.target.value;
      renderProductSections(activeQuery, activeCategory);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("bg-[#000]", "text-white", "border-[#000]");
        b.classList.add("bg-[#F2F2F2]", "text-[#666]", "border-transparent");
      });
      btn.classList.remove("bg-[#F2F2F2]", "text-[#666]", "border-transparent");
      btn.classList.add("bg-[#000]", "text-white", "border-[#000]");

      activeCategory = btn.getAttribute("data-category") || "all";
      renderProductSections(activeQuery, activeCategory);
    });
  });

  // Initial render of product sections
  renderProductSections();

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuDrawer = document.getElementById("mobile-menu-drawer");
  const mobileMenuClose = document.getElementById("mobile-menu-close");

  if (mobileMenuBtn && mobileMenuDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenuDrawer.classList.remove("translate-x-full");
    });
  }
  if (mobileMenuClose && mobileMenuDrawer) {
    mobileMenuClose.addEventListener("click", () => {
      mobileMenuDrawer.classList.add("translate-x-full");
    });
  }

  // Periodic stock sync every 30 seconds
  setInterval(fetchLiveStock, 30000);
});
