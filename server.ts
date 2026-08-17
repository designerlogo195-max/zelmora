import express, { Request, Response, NextFunction } from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";

interface Order {
  id: string;
  createdAt: string;
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  total: number;
  customerName: string;
  phone: string;
  karachiArea: string;
  address: string;
  status: "New" | "Confirmed" | "Shipped" | "Completed" | "Cancelled";
  stockRestored?: boolean;
}

interface DatabaseSchema {
  stock: Record<string, number>;
  orders: Order[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "store.json");

// Default initial product stock values
const DEFAULT_INITIAL_STOCK: Record<string, number> = {
  zara: 8,
  ayesha: 6,
  maria: 5,
  sana: 10,
  kayseria: 4,
  khaadi: 7,
  noor: 5,
  bareeze: 6,
};

// Initial in-memory data store with file persistence
let db: DatabaseSchema = {
  stock: { ...DEFAULT_INITIAL_STOCK },
  orders: [],
};

// Initialize or load database from file
function initDatabase() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      db.stock = { ...DEFAULT_INITIAL_STOCK, ...(parsed.stock || {}) };
      db.orders = Array.isArray(parsed.orders) ? parsed.orders : [];
    } else {
      saveDatabase();
    }
  } catch (err) {
    console.error("Error loading database file, using in-memory store:", err);
  }
}

function saveDatabase() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving database file:", err);
  }
}

initDatabase();

// Admin credentials & simple secure session storage
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@zelmora.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "zelmora2025";
const activeAdminTokens = new Set<string>();

// Mutex lock for atomic stock operations
let isLocked = false;
async function acquireLock(): Promise<() => void> {
  while (isLocked) {
    await new Promise((res) => setTimeout(res, 15));
  }
  isLocked = true;
  return () => {
    isLocked = false;
  };
}

// Authentication middleware
function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized. Admin login required." });
    return;
  }
  const token = authHeader.split(" ")[1];
  if (!activeAdminTokens.has(token)) {
    res.status(401).json({ error: "Session expired or invalid token." });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // ----------------------------------------------------
  // PUBLIC API ENDPOINTS
  // ----------------------------------------------------

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "Zelmora API", timestamp: new Date().toISOString() });
  });

  // Get current stock for all registered products
  app.get("/api/stock", (_req, res) => {
    res.json({ stock: db.stock });
  });

  // Get single product stock
  app.get("/api/stock/:id", (req, res) => {
    const { id } = req.params;
    const stockCount = db.stock[id] !== undefined ? db.stock[id] : 0;
    res.json({ id, stock: stockCount });
  });

  // Place order with atomic stock validation and deduction
  app.post("/api/orders", async (req, res) => {
    const unlock = await acquireLock();
    try {
      const {
        productId,
        productName,
        price,
        quantity,
        customerName,
        phone,
        karachiArea,
        address,
      } = req.body;

      if (!productId || !customerName || !phone || !address || !karachiArea) {
        res.status(400).json({ error: "All order fields are required." });
        return;
      }

      const qty = parseInt(quantity, 10);
      if (isNaN(qty) || qty <= 0) {
        res.status(400).json({ error: "Invalid quantity requested." });
        return;
      }

      // If product does not exist in stock table yet, default to 0
      const currentStock = db.stock[productId] !== undefined ? db.stock[productId] : 0;

      if (currentStock < qty) {
        res.status(409).json({
          error:
            currentStock === 0
              ? "Sorry, this product is currently OUT OF STOCK."
              : `Only ${currentStock} item${currentStock > 1 ? "s are" : " is"} available.`,
          currentStock,
        });
        return;
      }

      // Deduct stock atomically
      db.stock[productId] = currentStock - qty;

      const orderPrice = Number(price) || 0;
      const orderTotal = orderPrice * qty;
      const orderId = `ZLM-${Math.floor(100000 + Math.random() * 900000)}`;

      const newOrder: Order = {
        id: orderId,
        createdAt: new Date().toISOString(),
        productId,
        productName: productName || productId,
        price: orderPrice,
        quantity: qty,
        total: orderTotal,
        customerName: customerName.trim(),
        phone: phone.trim(),
        karachiArea: karachiArea.trim(),
        address: address.trim(),
        status: "New",
        stockRestored: false,
      };

      db.orders.unshift(newOrder);
      saveDatabase();

      res.status(201).json({
        success: true,
        message: "Order placed successfully!",
        order: newOrder,
        remainingStock: db.stock[productId],
      });
    } catch (err: any) {
      console.error("Order processing error:", err);
      res.status(500).json({ error: "Failed to process order. Please try again." });
    } finally {
      unlock();
    }
  });

  // ----------------------------------------------------
  // ADMIN AUTHENTICATION
  // ----------------------------------------------------

  app.post("/api/admin/login", (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(401).json({ error: "Invalid Admin Credentials" });
      return;
    }

    if (email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD) {
      const token = crypto.randomBytes(32).toString("hex");
      activeAdminTokens.add(token);
      res.json({
        success: true,
        token,
        admin: { email: ADMIN_EMAIL, role: "Super Admin" },
      });
    } else {
      res.status(401).json({ error: "Invalid Admin Credentials" });
    }
  });

  app.post("/api/admin/logout", (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      activeAdminTokens.delete(token);
    }
    res.json({ success: true, message: "Logged out successfully" });
  });

  app.get("/api/admin/verify", requireAdminAuth, (_req, res) => {
    res.json({ valid: true, email: ADMIN_EMAIL });
  });

  // ----------------------------------------------------
  // ADMIN DASHBOARD & STOCK MANAGEMENT
  // ----------------------------------------------------

  app.get("/api/admin/overview", requireAdminAuth, (_req, res) => {
    const stockEntries = Object.entries(db.stock);
    const totalProducts = stockEntries.length;
    const totalStock = stockEntries.reduce((sum, [, count]) => sum + count, 0);
    const outOfStockCount = stockEntries.filter(([, count]) => count <= 0).length;
    const totalOrders = db.orders.length;
    const totalRevenue = db.orders
      .filter((o) => o.status !== "Cancelled")
      .reduce((sum, o) => sum + o.total, 0);

    res.json({
      totalProducts,
      totalStock,
      outOfStockCount,
      totalOrders,
      totalRevenue,
      recentOrders: db.orders.slice(0, 5),
    });
  });

  app.post("/api/admin/stock", requireAdminAuth, async (req, res) => {
    const unlock = await acquireLock();
    try {
      const { productId, stock } = req.body;
      if (!productId || stock === undefined) {
        res.status(400).json({ error: "productId and stock are required." });
        return;
      }

      const numStock = parseInt(stock, 10);
      if (isNaN(numStock) || numStock < 0) {
        res.status(400).json({ error: "Stock must be a non-negative number." });
        return;
      }

      db.stock[productId] = numStock;
      saveDatabase();

      res.json({
        success: true,
        productId,
        stock: db.stock[productId],
        message: `Stock updated for ${productId} to ${numStock}`,
      });
    } finally {
      unlock();
    }
  });

  app.get("/api/admin/orders", requireAdminAuth, (_req, res) => {
    res.json({ orders: db.orders });
  });

  app.post("/api/admin/orders/:id/status", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["New", "Confirmed", "Shipped", "Completed", "Cancelled"];
    if (!validStatuses.includes(status)) {
      res.status(400).json({ error: "Invalid status value." });
      return;
    }

    const order = db.orders.find((o) => o.id === id);
    if (!order) {
      res.status(404).json({ error: "Order not found." });
      return;
    }

    order.status = status;
    saveDatabase();

    res.json({ success: true, order });
  });

  app.post("/api/admin/orders/:id/restore-stock", requireAdminAuth, async (req, res) => {
    const unlock = await acquireLock();
    try {
      const { id } = req.params;
      const order = db.orders.find((o) => o.id === id);

      if (!order) {
        res.status(404).json({ error: "Order not found." });
        return;
      }

      if (order.status !== "Cancelled") {
        res.status(400).json({ error: "Stock can only be restored for Cancelled orders." });
        return;
      }

      if (order.stockRestored) {
        res.status(400).json({ error: "Stock for this order has already been restored." });
        return;
      }

      const current = db.stock[order.productId] || 0;
      db.stock[order.productId] = current + order.quantity;
      order.stockRestored = true;
      saveDatabase();

      res.json({
        success: true,
        message: `Restored ${order.quantity} units to ${order.productName || order.productId}.`,
        newStock: db.stock[order.productId],
        order,
      });
    } finally {
      unlock();
    }
  });

  // ----------------------------------------------------
  // VITE & STATIC FILES MIDDLEWARE
  // ----------------------------------------------------

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Zelmora Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
