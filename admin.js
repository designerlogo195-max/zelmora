/**
 * Zelmora - Private Admin Dashboard Script
 * Secure Stock Control, Live Inventory, Order Processing & Analytics
 */

const TOKEN_KEY = "zelmora_admin_token";

// Check authentication immediately
async function checkAuth() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) {
    window.location.href = "admin-login.html";
    return null;
  }

  try {
    const res = await fetch("/api/admin/verify", {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!res.ok) {
      localStorage.removeItem(TOKEN_KEY);
      window.location.href = "admin-login.html";
      return null;
    }

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Auth verification failed:", err);
    localStorage.removeItem(TOKEN_KEY);
    window.location.href = "admin-login.html";
    return null;
  }
}

// Global Admin State
let adminData = {
  stock: {},
  orders: [],
  activeOrderFilter: "all",
  orderSearchQuery: ""
};

// Toast notification
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  const bg = type === "success" ? "bg-emerald-800 text-white" : "bg-rose-800 text-white";
  toast.className = `flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-sm font-medium transition-all duration-300 transform translate-y-2 opacity-0 ${bg}`;
  toast.innerHTML = `
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.classList.remove("translate-y-2", "opacity-0");
  }, 10);

  // Auto dismiss
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// -------------------------------------------------------------
// LOAD DASHBOARD DATA
// -------------------------------------------------------------
async function loadDashboardData() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return;

  try {
    // 1. Fetch stock
    const stockRes = await fetch("/api/stock");
    if (stockRes.ok) {
      const sData = await stockRes.json();
      adminData.stock = sData.stock || {};
    }

    // 2. Fetch orders
    const ordersRes = await fetch("/api/admin/orders", {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (ordersRes.ok) {
      const oData = await ordersRes.json();
      adminData.orders = oData.orders || [];
    }

    renderOverviewStats();
    renderStockManagementTable();
    renderOrdersList();
  } catch (err) {
    console.error("Error loading dashboard data:", err);
    showToast("Error loading data from server", "error");
  }
}

// -------------------------------------------------------------
// RENDER OVERVIEW STATS
// -------------------------------------------------------------
function renderOverviewStats() {
  const products = window.ZELMORA_PRODUCTS || [];
  const totalProducts = products.length;

  let totalStockCount = 0;
  let outOfStockCount = 0;

  products.forEach(p => {
    const s = adminData.stock[p.id] !== undefined ? adminData.stock[p.id] : 0;
    totalStockCount += s;
    if (s <= 0) outOfStockCount++;
  });

  const totalOrders = adminData.orders.length;
  const totalRevenue = adminData.orders
    .filter(o => o.status !== "Cancelled")
    .reduce((sum, o) => sum + (o.total || 0), 0);

  const statProducts = document.getElementById("stat-total-products");
  const statStock = document.getElementById("stat-total-stock");
  const statOutStock = document.getElementById("stat-out-stock");
  const statOrders = document.getElementById("stat-total-orders");
  const statRevenue = document.getElementById("stat-total-revenue");

  if (statProducts) statProducts.innerText = totalProducts;
  if (statStock) statStock.innerText = `${totalStockCount} units`;
  if (statOutStock) statOutStock.innerText = outOfStockCount;
  if (statOrders) statOrders.innerText = totalOrders;
  if (statRevenue) statRevenue.innerText = `Rs. ${totalRevenue.toLocaleString()}`;
}

// -------------------------------------------------------------
// RENDER STOCK MANAGEMENT TABLE
// -------------------------------------------------------------
function renderStockManagementTable() {
  const container = document.getElementById("stock-items-container");
  if (!container) return;

  const products = window.ZELMORA_PRODUCTS || [];

  if (products.length === 0) {
    container.innerHTML = `<p class="text-stone-500 text-sm p-4">No products registered yet in script.js</p>`;
    return;
  }

  container.innerHTML = products.map(product => {
    const currentStock = adminData.stock[product.id] !== undefined ? adminData.stock[product.id] : 0;
    const isOut = currentStock <= 0;

    return `
      <div class="p-4 sm:p-5 bg-white border border-stone-200 rounded-xl shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:border-amber-700/30">
        <!-- Product Info -->
        <div class="flex items-center gap-4">
          <img 
            src="${product.image}" 
            alt="${product.name}" 
            class="w-16 h-20 object-cover rounded-lg bg-stone-100 border border-stone-200 ${isOut ? "grayscale" : ""}"
          />
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h4 class="font-serif font-bold text-stone-900 text-base">${product.name}</h4>
              ${product.newArrival ? `<span class="px-2 py-0.5 text-[10px] font-bold uppercase bg-amber-100 text-amber-900 rounded">New</span>` : ""}
            </div>
            <p class="text-xs text-stone-500 mt-0.5">
              Category: <span class="capitalize font-medium text-stone-700">${product.category}</span> &bull; 
              Page: <a href="${product.page}" target="_blank" class="text-amber-800 underline">${product.page}</a>
            </p>
            <p class="text-xs font-semibold text-stone-900 mt-1">
              Price: Rs. ${product.price.toLocaleString()}
            </p>
          </div>
        </div>

        <!-- Stock Actions -->
        <div class="flex items-center gap-3 self-end md:self-center flex-wrap">
          <div class="text-right mr-2">
            <span class="text-[11px] uppercase tracking-wider text-stone-500 block">Status</span>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
              isOut 
                ? "bg-rose-100 text-rose-800 border border-rose-200" 
                : "bg-emerald-100 text-emerald-800 border border-emerald-200"
            }">
              ${isOut ? "OUT OF STOCK" : `In Stock (${currentStock})`}
            </span>
          </div>

          <div class="flex items-center gap-2">
            <input 
              type="number" 
              id="stock-input-${product.id}" 
              value="${currentStock}" 
              min="0" 
              class="w-20 px-3 py-2 text-center text-sm font-semibold border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700 bg-stone-50"
            />
            <button 
              onclick="updateProductStock('${product.id}')" 
              class="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-semibold tracking-wide transition-all shadow-xs hover:shadow cursor-pointer flex items-center gap-1.5"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
              Update Stock
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// -------------------------------------------------------------
// UPDATE STOCK FUNCTION
// -------------------------------------------------------------
window.updateProductStock = async function(productId) {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return;

  const input = document.getElementById(`stock-input-${productId}`);
  if (!input) return;

  const newStock = parseInt(input.value, 10);
  if (isNaN(newStock) || newStock < 0) {
    alert("Please enter a valid stock quantity (0 or greater).");
    return;
  }

  const product = window.ZELMORA_PRODUCTS.find(p => p.id === productId);
  const prodName = product ? product.name : productId;

  try {
    const res = await fetch("/api/admin/stock", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ productId, stock: newStock })
    });

    const data = await res.json();

    if (!res.ok) {
      showToast(data.error || "Failed to update stock", "error");
      return;
    }

    adminData.stock[productId] = newStock;
    showToast(`Stock for ${prodName} updated to ${newStock} successfully!`);
    
    renderOverviewStats();
    renderStockManagementTable();
  } catch (err) {
    console.error("Error updating stock:", err);
    showToast("Network error while updating stock", "error");
  }
};

// -------------------------------------------------------------
// RENDER ORDERS LIST
// -------------------------------------------------------------
function renderOrdersList() {
  const container = document.getElementById("orders-container");
  if (!container) return;

  let orders = [...adminData.orders];

  // Filter by status tab
  if (adminData.activeOrderFilter !== "all") {
    orders = orders.filter(o => o.status.toLowerCase() === adminData.activeOrderFilter.toLowerCase());
  }

  // Filter by search query
  if (adminData.orderSearchQuery.trim()) {
    const q = adminData.orderSearchQuery.toLowerCase().trim();
    orders = orders.filter(o =>
      (o.id && o.id.toLowerCase().includes(q)) ||
      (o.customerName && o.customerName.toLowerCase().includes(q)) ||
      (o.phone && o.phone.toLowerCase().includes(q)) ||
      (o.karachiArea && o.karachiArea.toLowerCase().includes(q)) ||
      (o.productName && o.productName.toLowerCase().includes(q))
    );
  }

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="py-12 text-center text-stone-500 bg-white rounded-xl border border-stone-200">
        <svg class="w-12 h-12 mx-auto text-stone-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
        <p class="font-medium text-stone-800">No orders found</p>
        <p class="text-xs text-stone-400 mt-1">Orders placed by customers will appear here automatically.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = orders.map(order => {
    const formattedDate = new Date(order.createdAt).toLocaleString("en-PK", {
      dateStyle: "medium",
      timeStyle: "short"
    });

    const statusColors = {
      New: "bg-blue-100 text-blue-800 border-blue-200",
      Confirmed: "bg-amber-100 text-amber-800 border-amber-200",
      Shipped: "bg-purple-100 text-purple-800 border-purple-200",
      Completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
      Cancelled: "bg-rose-100 text-rose-800 border-rose-200"
    };

    const cleanPhone = order.phone.replace(/[^0-9]/g, "");
    const waLink = `https://wa.me/92${cleanPhone.startsWith("0") ? cleanPhone.slice(1) : cleanPhone}`;

    return `
      <div class="p-5 bg-white border border-stone-200 rounded-xl shadow-xs hover:border-amber-700/40 transition-all flex flex-col gap-4">
        <!-- Header row -->
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
          <div class="flex items-center gap-3">
            <span class="px-2.5 py-1 bg-stone-900 text-amber-400 text-xs font-mono font-bold rounded">${order.id}</span>
            <span class="text-xs text-stone-500">${formattedDate}</span>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-xs text-stone-500 font-medium">Status:</span>
            <select 
              onchange="changeOrderStatus('${order.id}', this.value)"
              class="text-xs font-semibold rounded-lg px-2.5 py-1 border border-stone-300 bg-stone-50 focus:ring-1 focus:ring-amber-700"
            >
              <option value="New" ${order.status === "New" ? "selected" : ""}>New</option>
              <option value="Confirmed" ${order.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
              <option value="Shipped" ${order.status === "Shipped" ? "selected" : ""}>Shipped</option>
              <option value="Completed" ${order.status === "Completed" ? "selected" : ""}>Completed</option>
              <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
            </select>
          </div>
        </div>

        <!-- Body Info -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <!-- Product & Total -->
          <div class="bg-stone-50 p-3.5 rounded-lg border border-stone-200/60">
            <p class="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">Item Ordered</p>
            <p class="font-serif font-bold text-stone-900 text-sm">${order.productName || order.productId}</p>
            <div class="flex items-center justify-between mt-2 pt-2 border-t border-stone-200">
              <span class="text-stone-600">Quantity: <strong>${order.quantity}</strong> &times; Rs. ${order.price.toLocaleString()}</span>
              <span class="font-bold text-stone-900 text-sm">Total: Rs. ${order.total.toLocaleString()}</span>
            </div>
          </div>

          <!-- Customer details -->
          <div class="bg-stone-50 p-3.5 rounded-lg border border-stone-200/60 flex flex-col justify-between">
            <div>
              <p class="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">Customer Information</p>
              <p class="font-semibold text-stone-900 text-sm">${order.customerName}</p>
              <p class="text-stone-600 mt-0.5">
                Area: <strong class="text-amber-900">${order.karachiArea}</strong>
              </p>
              <p class="text-stone-500 mt-1 line-clamp-2">${order.address}</p>
            </div>
            
            <div class="mt-3 pt-2 border-t border-stone-200 flex items-center justify-between">
              <span class="text-stone-700 font-mono font-medium">${order.phone}</span>
              <a 
                href="${waLink}" 
                target="_blank" 
                class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded hover:bg-emerald-100 transition-colors"
              >
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.531 1.77.82 2.796.821 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.488-.482-4.949-1.32l-5.051 1.384 1.385-5.053c-.838-1.461-1.32-3.147-1.32-4.949 0-5.514 4.486-10 10-10s10 4.486 10 10z"/></svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <!-- Cancellation & Stock Restore Action -->
        ${order.status === "Cancelled" ? `
          <div class="p-3 bg-rose-50 border border-rose-200 rounded-lg flex items-center justify-between flex-wrap gap-2 text-xs">
            <span class="text-rose-800 font-medium">
              Order has been marked as Cancelled.
              ${order.stockRestored ? "<strong>(Stock has been restored to inventory)</strong>" : ""}
            </span>
            ${!order.stockRestored ? `
              <button 
                onclick="restoreOrderStock('${order.id}')" 
                class="px-3 py-1.5 bg-rose-800 hover:bg-rose-900 text-white rounded font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
              >
                Restore ${order.quantity} units to Stock
              </button>
            ` : ""}
          </div>
        ` : ""}
      </div>
    `;
  }).join("");
}

// -------------------------------------------------------------
// CHANGE ORDER STATUS
// -------------------------------------------------------------
window.changeOrderStatus = async function(orderId, newStatus) {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return;

  try {
    const res = await fetch(`/api/admin/orders/${orderId}/status`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status: newStatus })
    });

    const data = await res.json();

    if (!res.ok) {
      showToast(data.error || "Failed to update order status", "error");
      return;
    }

    const o = adminData.orders.find(ord => ord.id === orderId);
    if (o) o.status = newStatus;

    showToast(`Order ${orderId} status set to ${newStatus}`);
    renderOverviewStats();
    renderOrdersList();
  } catch (err) {
    console.error("Error updating status:", err);
    showToast("Network error updating order status", "error");
  }
};

// -------------------------------------------------------------
// RESTORE STOCK FOR CANCELLED ORDER
// -------------------------------------------------------------
window.restoreOrderStock = async function(orderId) {
  if (!confirm(`Are you sure you want to restore the stock for order ${orderId}?`)) return;

  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return;

  try {
    const res = await fetch(`/api/admin/orders/${orderId}/restore-stock`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();

    if (!res.ok) {
      showToast(data.error || "Failed to restore stock", "error");
      return;
    }

    showToast(data.message || "Stock restored successfully!");

    // Refresh data
    await loadDashboardData();
  } catch (err) {
    console.error("Error restoring stock:", err);
    showToast("Failed to restore stock", "error");
  }
};

// -------------------------------------------------------------
// LOGOUT
// -------------------------------------------------------------
window.adminLogout = async function() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (e) {
      // ignore
    }
  }
  localStorage.removeItem(TOKEN_KEY);
  window.location.href = "admin-login.html";
};

// -------------------------------------------------------------
// INITIALIZE ADMIN PANEL
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", async () => {
  const adminUser = await checkAuth();
  if (!adminUser) return;

  const userEmailDisplay = document.getElementById("admin-user-email");
  if (userEmailDisplay && adminUser.email) {
    userEmailDisplay.innerText = adminUser.email;
  }

  // Load initial data
  await loadDashboardData();

  // Setup order search & tab filters
  const searchInput = document.getElementById("admin-order-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      adminData.orderSearchQuery = e.target.value;
      renderOrdersList();
    });
  }

  const tabBtns = document.querySelectorAll(".order-tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => {
        b.classList.remove("bg-stone-900", "text-white");
        b.classList.add("bg-stone-100", "text-stone-600");
      });
      btn.classList.remove("bg-stone-100", "text-stone-600");
      btn.classList.add("bg-stone-900", "text-white");

      adminData.activeOrderFilter = btn.getAttribute("data-status") || "all";
      renderOrdersList();
    });
  });

  // Setup auto-refresh every 20 seconds
  setInterval(loadDashboardData, 20000);
});
