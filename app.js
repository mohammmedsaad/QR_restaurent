// ==========================================
// MENU DATA (From web_billing application)
// ==========================================
const MENU_ITEMS = [
    // Combos
    { id: "cm1", name: "Medium Bucket", price: 450, category: "Combos" },
    { id: "cm2", name: "Family Bucket", price: 700, category: "Combos" },
    { id: "cm3", name: "2pcs Crispy Chicken Combo", price: 180, category: "Combos" },
    { id: "cm4", name: "Crispy Burger Combo", price: 180, category: "Combos" },
    { id: "cm5", name: "Crispy Roll Combo", price: 180, category: "Combos" },

    // Barbeque
    { id: "bq1", name: "Arabian Barbeque - Half", price: 200, category: "Barbeque" },
    { id: "bq2", name: "Arabian Barbeque - Full", price: 400, category: "Barbeque" },
    { id: "bq3", name: "Indian Barbeque - Half", price: 200, category: "Barbeque" },
    { id: "bq4", name: "Indian Barbeque - Full", price: 400, category: "Barbeque" },

    // Grill Chicken
    { id: "gc1", name: "Peri Peri Smokey Grill - 2 Leg pcs", price: 110, category: "Grill Chicken" },
    { id: "gc2", name: "Peri Peri Smokey Grill - 4 Leg pcs", price: 220, category: "Grill Chicken" },
    { id: "gc3", name: "Peri Peri Smokey Grill - 3 Wings", price: 130, category: "Grill Chicken" },
    { id: "gc4", name: "Peri Peri Smokey Grill - 5 Wings", price: 200, category: "Grill Chicken" },

    // Fried Chicken
    { id: "fc1", name: "Mini Box (6 pcs)", price: 250, category: "Fried Chicken" },
    { id: "fc2", name: "Medium Box (12 pcs)", price: 470, category: "Fried Chicken" },
    { id: "fc3", name: "Large Box (20 pcs)", price: 720, category: "Fried Chicken" },
    { id: "fc4", name: "Leg Pieces (2 pcs)", price: 110, category: "Fried Chicken" },
    { id: "fc5", name: "Apple Chicken (3 pcs)", price: 90, category: "Fried Chicken" },
    { id: "fc6", name: "Apple Chicken (6 pcs)", price: 170, category: "Fried Chicken" },
    { id: "fc7", name: "Hot Wings (7 pcs)", price: 120, category: "Fried Chicken" },

    // Boneless Items
    { id: "bl1", name: "Chicken Popcorn (Small)", price: 140, category: "Boneless Items" },
    { id: "bl2", name: "Chicken Popcorn (Large)", price: 200, category: "Boneless Items" },
    { id: "bl3", name: "Chicken Strips (3 pcs)", price: 110, category: "Boneless Items" },
    { id: "bl4", name: "Chicken Strips (6 pcs)", price: 200, category: "Boneless Items" },
    { id: "bl6", name: "Chicken Nuggets (6 pcs)", price: 110, category: "Boneless Items" },
    { id: "bl5", name: "Chicken Nuggets (10 pcs)", price: 170, category: "Boneless Items" },

    // Burgers
    { id: "bg1", name: "Hot & Crispy Chicken Burger", price: 100, category: "Burgers" },
    { id: "bg2", name: "Mega Crispy Chicken Burger", price: 150, category: "Burgers" },
    { id: "bg3", name: "Egg Burger", price: 70, category: "Burgers" },
    { id: "bg4", name: "Veg Burger", price: 80, category: "Burgers" },
    { id: "fw1", name: "Potato Wedges", price: 100, category: "Burgers" },
    { id: "fw2", name: "French Fries (S)", price: 80, category: "Burgers" },
    { id: "fw3", name: "French Fries (L)", price: 120, category: "Burgers" },
    { id: "fw4", name: "Masala Fries (S)", price: 90, category: "Burgers" },
    { id: "fw5", name: "Masala Fries (L)", price: 130, category: "Burgers" },
    { id: "ex1", name: "Extra Cheese", price: 20, category: "Burgers" },

    // Non-Veg Rolls
    { id: "rl1", name: "Crispy Chicken Roll", price: 110, category: "Non-Veg Rolls" },
    { id: "rl2", name: "Cheese Chicken Roll", price: 130, category: "Non-Veg Rolls" },
    { id: "rl3", name: "Shawarma", price: 90, category: "Non-Veg Rolls" },
    { id: "rl4", name: "Spl. Shawarma", price: 120, category: "Non-Veg Rolls" },
    { id: "rl5", name: "Spl. Shawarma (Full Chicken)", price: 130, category: "Non-Veg Rolls" },

    // Veg Rolls
    { id: "rl6", name: "Egg Roll", price: 70, category: "Veg Rolls" },
    { id: "rl7", name: "Veg Roll", price: 80, category: "Veg Rolls" },
    { id: "rl8", name: "Paneer Roll", price: 90, category: "Veg Rolls" },
    { id: "rl9", name: "Aaloo Roll", price: 80, category: "Veg Rolls" },
    { id: "rl10", name: "French Fries Roll", price: 80, category: "Veg Rolls" },

    // Veg Pizza
    { id: "pz1", name: "Paneer Pizza (Reg)", price: 199, category: "Veg Pizza" },
    { id: "pz2", name: "Paneer Pizza (Med)", price: 299, category: "Veg Pizza" },
    { id: "pz3", name: "Paneer Pizza (Lrg)", price: 399, category: "Veg Pizza" },
    { id: "pz4", name: "Mix Veg Pizza (Reg)", price: 179, category: "Veg Pizza" },
    { id: "pz5", name: "Mix Veg Pizza (Med)", price: 279, category: "Veg Pizza" },
    { id: "pz6", name: "Mix Veg Pizza (Lrg)", price: 379, category: "Veg Pizza" },
    { id: "pz7", name: "Veg Loaded Pizza (Reg)", price: 179, category: "Veg Pizza" },
    { id: "pz8", name: "Veg Loaded Pizza (Med)", price: 279, category: "Veg Pizza" },
    { id: "pz9", name: "Veg Loaded Pizza (Lrg)", price: 379, category: "Veg Pizza" },
    { id: "pz10", name: "Garden Pizza (Reg)", price: 179, category: "Veg Pizza" },
    { id: "pz11", name: "Garden Pizza (Med)", price: 279, category: "Veg Pizza" },
    { id: "pz12", name: "Garden Pizza (Lrg)", price: 379, category: "Veg Pizza" },
    { id: "pz13", name: "Kola Puri Pizza (Reg)", price: 179, category: "Veg Pizza" },
    { id: "pz14", name: "Kola Puri Pizza (Med)", price: 279, category: "Veg Pizza" },
    { id: "pz15", name: "Kola Puri Pizza (Lrg)", price: 379, category: "Veg Pizza" },

    // Non-Veg Pizza
    { id: "pz16", name: "Lovely Pizza (Reg)", price: 199, category: "Non-Veg Pizza" },
    { id: "pz17", name: "Lovely Pizza (Med)", price: 299, category: "Non-Veg Pizza" },
    { id: "pz18", name: "Lovely Pizza (Lrg)", price: 399, category: "Non-Veg Pizza" },
    { id: "pz19", name: "Crispy Chicken Pizza (Reg)", price: 199, category: "Non-Veg Pizza" },
    { id: "pz20", name: "Crispy Chicken Pizza (Med)", price: 299, category: "Non-Veg Pizza" },
    { id: "pz21", name: "Crispy Chicken Pizza (Lrg)", price: 399, category: "Non-Veg Pizza" },
    { id: "pz22", name: "Grill Chicken Pizza (Reg)", price: 199, category: "Non-Veg Pizza" },
    { id: "pz23", name: "Grill Chicken Pizza (Med)", price: 299, category: "Non-Veg Pizza" },
    { id: "pz24", name: "Grill Chicken Pizza (Lrg)", price: 399, category: "Non-Veg Pizza" },
    { id: "pz25", name: "Kolabeni Pizza (Reg)", price: 199, category: "Non-Veg Pizza" },
    { id: "pz26", name: "Kolabeni Pizza (Med)", price: 299, category: "Non-Veg Pizza" },
    { id: "pz27", name: "Kolabeni Pizza (Lrg)", price: 399, category: "Non-Veg Pizza" },
    { id: "pz28", name: "Peri Peri Pizza (Reg)", price: 199, category: "Non-Veg Pizza" },
    { id: "pz29", name: "Peri Peri Pizza (Med)", price: 299, category: "Non-Veg Pizza" },
    { id: "pz30", name: "Peri Peri Pizza (Lrg)", price: 399, category: "Non-Veg Pizza" },
    { id: "pz31", name: "Chicken Tikka Pizza (Reg)", price: 199, category: "Non-Veg Pizza" },
    { id: "pz32", name: "Chicken Tikka Pizza (Med)", price: 299, category: "Non-Veg Pizza" },
    { id: "pz33", name: "Chicken Tikka Pizza (Lrg)", price: 399, category: "Non-Veg Pizza" },
    { id: "pz34", name: "Schezwan Pizza (Reg)", price: 199, category: "Non-Veg Pizza" },
    { id: "pz35", name: "Schezwan Pizza (Med)", price: 299, category: "Non-Veg Pizza" },
    { id: "pz36", name: "Schezwan Pizza (Lrg)", price: 399, category: "Non-Veg Pizza" },

    // Milk Shakes
    { id: "ms1", name: "Vanilla Shake", price: 70, category: "Milk Shakes" },
    { id: "ms2", name: "Chocolate Shake", price: 80, category: "Milk Shakes" },
    { id: "ms3", name: "Fig & Honey Shake", price: 100, category: "Milk Shakes" },
    { id: "ms4", name: "Strawberry Shake", price: 90, category: "Milk Shakes" },
    { id: "ms5", name: "Butter Scotch Shake", price: 100, category: "Milk Shakes" },
    { id: "ms6", name: "Rose Milk Shake", price: 70, category: "Milk Shakes" },
    { id: "ms7", name: "Kiwi Shake", price: 100, category: "Milk Shakes" },
    { id: "ms8", name: "Oreo Shake", price: 100, category: "Milk Shakes" },

    // Khushers
    { id: "ks1", name: "Lemon Crusher", price: 70, category: "Khushers" },
    { id: "ks2", name: "Lemon Mojito", price: 80, category: "Khushers" },
    { id: "ks3", name: "Lime Mint (7up)", price: 70, category: "Khushers" },
    { id: "ks4", name: "Blue Lagoon", price: 80, category: "Khushers" },
    { id: "ks5", name: "Strawberry Mojito", price: 80, category: "Khushers" },

    // Ice Cream
    { id: "ic1", name: "Mango Scoop (S)", price: 40, category: "Ice Cream" },
    { id: "ic2", name: "Mango Scoop (D)", price: 70, category: "Ice Cream" },
    { id: "ic3", name: "Vanilla Scoop (S)", price: 40, category: "Ice Cream" },
    { id: "ic4", name: "Vanilla Scoop (D)", price: 70, category: "Ice Cream" },
    { id: "ic5", name: "Butter Scotch Scoop (S)", price: 40, category: "Ice Cream" },
    { id: "ic6", name: "Butter Scotch Scoop (D)", price: 70, category: "Ice Cream" },
    { id: "ic7", name: "Afgan Dry Fruits Scoop (S)", price: 50, category: "Ice Cream" },
    { id: "ic8", name: "Afgan Dry Fruits Scoop (D)", price: 80, category: "Ice Cream" },
    { id: "ic9", name: "Black Current Scoop (S)", price: 40, category: "Ice Cream" },
    { id: "ic10", name: "Black Current Scoop (D)", price: 70, category: "Ice Cream" },
    { id: "ic11", name: "Chocolate Scoop (S)", price: 40, category: "Ice Cream" },
    { id: "ic12", name: "Chocolate Scoop (D)", price: 70, category: "Ice Cream" },
    { id: "ic13", name: "Strawberry Scoop (S)", price: 40, category: "Ice Cream" },
    { id: "ic14", name: "Strawberry Scoop (D)", price: 70, category: "Ice Cream" }
];

const CATEGORIES = [
    "All",
    "Combos",
    "Barbeque",
    "Grill Chicken",
    "Fried Chicken",
    "Boneless Items",
    "Burgers",
    "Veg Rolls",
    "Non-Veg Rolls",
    "Veg Pizza",
    "Non-Veg Pizza",
    "Milk Shakes",
    "Khushers",
    "Ice Cream"
];

// ==========================================
// APPLICATION STATE
// ==========================================
let currentRole = "landing";
let currentTable = null;
let currentCategory = "All";
let searchQuery = "";
let cart = {}; // Format: { itemId: quantity }
let orders = []; // Shared order list
let selectedBillOrderId = null; // Owner portal state

// ==========================================
// CORE INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    loadOrders();
    setupUrlParams();
    renderCategoryNavbar();
    renderMenuGrid();
    setupStorageSync();
    updatePortalManagerQrCode();

    // Read active session if exists
    const storedKitchenAuth = localStorage.getItem("ss_kitchen_logged_in");
    const storedOwnerAuth = localStorage.getItem("ss_owner_logged_in");
    
    // Check if table is set in path or storage
    if (currentTable) {
        switchScreen("customer");
    } else {
        switchScreen("landing");
    }
});

// Setup Table and view from URL query params
function setupUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const tableParam = params.get("table");
    const roleParam = params.get("role");

    if (tableParam) {
        currentTable = parseInt(tableParam, 10);
        document.getElementById("global-table-indicator").innerText = `Table ${currentTable}`;
        document.getElementById("landing-table-select").value = currentTable;
    }
    
    if (roleParam) {
        if (roleParam === "kitchen") {
            const storedKitchenAuth = localStorage.getItem("ss_kitchen_logged_in");
            if (storedKitchenAuth === "true") {
                switchScreen("kitchen");
            } else {
                switchScreen("kitchen-login");
            }
        } else if (roleParam === "owner") {
            const storedOwnerAuth = localStorage.getItem("ss_owner_logged_in");
            if (storedOwnerAuth === "true") {
                switchScreen("owner");
            } else {
                switchScreen("owner-login");
            }
        }
    }
}

// Generate static QR code link
function updatePortalManagerQrCode() {
    const qrPlaceholder = document.getElementById("qrcode-image-placeholder");
    if (!qrPlaceholder) return;

    // Get current clean URL without query parameters to act as general customer menu page
    const cleanUrl = window.location.origin + window.location.pathname;
    
    // QR Server API link (free, fast public service)
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(cleanUrl)}`;
    
    const qrImage = document.createElement("img");
    qrImage.src = qrUrl;
    qrImage.alt = "Customer Menu QR Code";
    qrImage.onload = () => {
        qrPlaceholder.replaceWith(qrImage);
    };
}

// Toggle bottom console bar
function togglePortalManager() {
    const manager = document.getElementById("portal-manager");
    manager.classList.toggle("expanded");
}

// ==========================================
// ROUTING & PORTAL NAVIGATION
// ==========================================
function switchScreen(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll(".screen");
    screens.forEach(s => s.classList.remove("active"));

    // Activate selected screen
    const targetScreen = document.getElementById(`screen-${screenId}`);
    if (targetScreen) {
        targetScreen.classList.add("active");
    }

    currentRole = screenId;
    
    // Update active navbar tab styling and element visibilities
    document.querySelectorAll(".nav-tab").forEach(tab => tab.classList.remove("active"));
    
    let activeTabId = "";
    if (screenId === "customer") {
        activeTabId = "tab-customer";
        document.getElementById("global-table-indicator").classList.remove("hidden");
        document.getElementById("global-cart-btn").classList.remove("hidden");
        document.getElementById("global-track-btn").classList.remove("hidden");
        document.getElementById("global-staff-wrapper").classList.add("hidden");
        updateTrackingBadge();
    } else if (screenId === "landing") {
        activeTabId = "tab-customer";
        document.getElementById("global-table-indicator").classList.add("hidden");
        document.getElementById("global-cart-btn").classList.add("hidden");
        document.getElementById("global-track-btn").classList.add("hidden");
        document.getElementById("global-staff-wrapper").classList.remove("hidden");
    } else {
        if (screenId === "kitchen" || screenId === "kitchen-login") {
            activeTabId = "tab-kitchen";
        } else {
            activeTabId = "tab-owner";
        }
        document.getElementById("global-table-indicator").classList.add("hidden");
        document.getElementById("global-cart-btn").classList.add("hidden");
        document.getElementById("global-track-btn").classList.add("hidden");
        document.getElementById("global-staff-wrapper").classList.add("hidden");
    }
    
    const activeTab = document.getElementById(activeTabId);
    if (activeTab) {
        activeTab.classList.add("active");
    }

    // Synchronize UI headers/dashboards on load
    if (screenId === "kitchen") {
        renderKitchenQueue();
    } else if (screenId === "owner") {
        renderOwnerDashboard();
    }
}

function switchRole(role, tableNum = null) {
    if (role === "customer") {
        currentTable = tableNum;
        document.getElementById("global-table-indicator").innerText = currentTable ? `Table ${currentTable}` : "Table --";
        // Push state to URL
        window.history.pushState({}, "", `?table=${tableNum}`);
        switchScreen("customer");
    } else if (role === "kitchen") {
        window.history.pushState({}, "", "?role=kitchen");
        const storedKitchenAuth = localStorage.getItem("ss_kitchen_logged_in");
        if (storedKitchenAuth === "true") {
            switchScreen("kitchen");
        } else {
            switchScreen("kitchen-login");
        }
    } else if (role === "owner") {
        window.history.pushState({}, "", "?role=owner");
        const storedOwnerAuth = localStorage.getItem("ss_owner_logged_in");
        if (storedOwnerAuth === "true") {
            switchScreen("owner");
        } else {
            switchScreen("owner-login");
        }
    }
}

function enterCustomerFromLanding() {
    const tableSelect = document.getElementById("landing-table-select");
    const selectedVal = parseInt(tableSelect.value, 10);
    switchRole("customer", selectedVal);
}

// Table dropdown helpers
function toggleTableDropdown() {
    const dropdown = document.getElementById("table-select-dropdown");
    if (dropdown) {
        dropdown.classList.toggle("hidden");
    }
}

function setTableFromDropdown(tableNum) {
    toggleTableDropdown();
    switchRole("customer", tableNum);
}

// Staff dropdown helpers
function toggleStaffDropdown() {
    const dropdown = document.getElementById("staff-select-dropdown");
    if (dropdown) {
        dropdown.classList.toggle("hidden");
    }
}

function switchStaffRole(role) {
    const dropdown = document.getElementById("staff-select-dropdown");
    if (dropdown) {
        dropdown.classList.add("hidden");
    }
    switchRole(role);
}

// ==========================================
// ORDER TRACKING FUNCTIONS
// ==========================================
function toggleOrderTracking(isOpen) {
    const drawer = document.getElementById("tracking-drawer");
    if (isOpen) {
        drawer.classList.add("active");
        renderTrackedOrders();
    } else {
        drawer.classList.remove("active");
    }
}

function updateTrackingBadge() {
    const badge = document.getElementById("track-active-count");
    if (!badge) return;

    if (!currentTable) {
        badge.style.display = "none";
        return;
    }

    loadOrders();
    const activeCount = orders.filter(o => o.tableNum == currentTable && o.status !== "Billed").length;

    if (activeCount > 0) {
        badge.innerText = activeCount;
        badge.style.display = "flex";
    } else {
        badge.style.display = "none";
    }
}

function renderTrackedOrders() {
    const container = document.getElementById("tracking-items");
    const tableIndicator = document.getElementById("tracking-table-indicator");
    if (tableIndicator) {
        tableIndicator.innerText = currentTable ? `Table ${currentTable}` : "Table --";
    }

    if (!currentTable) {
        container.innerHTML = `<div class="empty-cart-msg">Please select a table to view orders.</div>`;
        return;
    }

    loadOrders();
    const tableOrders = orders.filter(o => o.tableNum == currentTable);
    if (tableOrders.length === 0) {
        container.innerHTML = `<div class="empty-cart-msg">No orders placed yet. Add delicious food from the menu!</div>`;
        return;
    }

    const sortedOrders = [...tableOrders].sort((a, b) => b.timestamp - a.timestamp);

    container.innerHTML = sortedOrders.map(ord => {
        const formattedTime = new Date(ord.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const itemsHtml = ord.items.map(item => `
            <li class="tracked-order-item">
                <span>${item.name} <span class="tracked-order-item-qty">x${item.qty}</span></span>
                <span>₹${item.price * item.qty}</span>
            </li>
        `).join("");

        let step1Class = "completed";
        let step2Class = "pending";
        let step3Class = "pending";

        if (ord.status === "Preparing") {
            step2Class = "active";
        } else if (ord.status === "Ready") {
            step2Class = "completed";
            step3Class = "active";
        } else if (ord.status === "Billed") {
            step2Class = "completed";
            step3Class = "completed";
        } else {
            step1Class = "active";
        }

        let badgeClass = "new";
        if (ord.status === "Preparing") badgeClass = "preparing";
        if (ord.status === "Ready" || ord.status === "Billed") badgeClass = "ready";

        return `
            <div class="tracked-order-card">
                <div class="tracked-order-header">
                    <span class="tracked-order-id">${ord.id}</span>
                    <span class="status-badge ${badgeClass}">${ord.status === 'Billed' ? 'Served & Paid' : ord.status}</span>
                </div>
                <ul class="tracked-order-items">
                    ${itemsHtml}
                    <li class="tracked-order-item" style="border-top: 1px dashed var(--border-color); padding-top: 8px; font-weight: 700; margin-top: 4px;">
                        <span>Total</span>
                        <span>₹${ord.subtotal}</span>
                    </li>
                </ul>
                
                <div class="tracked-order-progress">
                    <div class="progress-step ${step1Class}">
                        <div class="step-dot">📥</div>
                        <div class="step-label">Received</div>
                    </div>
                    <div class="progress-step ${step2Class}">
                        <div class="step-dot">🧑‍🍳</div>
                        <div class="step-label">Cooking</div>
                    </div>
                    <div class="progress-step ${step3Class}">
                        <div class="step-dot">🛎️</div>
                        <div class="step-label">Ready</div>
                    </div>
                </div>
                <div class="tracked-order-time" style="text-align: right; margin-top: 4px; color: var(--text-muted);">
                    Placed at ${formattedTime}
                </div>
            </div>
        `;
    }).join("");
}

// STATE MANAGEMENT & SYNC
// ==========================================
function loadOrders() {
    const stored = localStorage.getItem("ss_orders");
    if (stored) {
        orders = JSON.parse(stored);
    } else {
        orders = [];
    }
    return orders;
}

function saveOrders() {
    localStorage.setItem("ss_orders", JSON.stringify(orders));
    updateTrackingBadge();
    const trackingDrawer = document.getElementById("tracking-drawer");
    if (trackingDrawer && trackingDrawer.classList.contains("active")) {
        renderTrackedOrders();
    }
}

function setupStorageSync() {
    window.addEventListener("storage", (e) => {
        if (e.key === "ss_orders") {
            loadOrders();
            // Re-render target views if they are currently active
            if (currentRole === "kitchen") {
                renderKitchenQueue();
            } else if (currentRole === "owner") {
                renderOwnerDashboard();
                if (selectedBillOrderId) {
                    recalculateInvoice();
                }
            }
            updateTrackingBadge();
            const trackingDrawer = document.getElementById("tracking-drawer");
            if (trackingDrawer && trackingDrawer.classList.contains("active")) {
                renderTrackedOrders();
            }
        }
    });
}

// ==========================================
// CLIENT AUTHENTICATION (KITCHEN & OWNER)
// ==========================================
function handleAuth(event, role) {
    event.preventDefault();
    const userField = document.getElementById(`${role}-username`);
    const passField = document.getElementById(`${role}-password`);
    const errorMsg = document.getElementById(`${role}-auth-error`);

    const username = userField.value.trim().toLowerCase();
    const password = passField.value;

    if (username === role && password === role) {
        localStorage.setItem(`ss_${role}_logged_in`, "true");
        errorMsg.innerText = "";
        userField.value = "";
        passField.value = "";
        switchScreen(role);
    } else {
        errorMsg.innerText = "Invalid credentials. Hint: use '" + role + "'";
    }
}

function logout(role) {
    localStorage.removeItem(`ss_${role}_logged_in`);
    // Remove query params
    window.history.pushState({}, "", window.location.pathname);
    switchScreen("landing");
}

// ==========================================
// CUSTOMER MENU RENDERING & LOGIC
// ==========================================
function renderCategoryNavbar() {
    const container = document.getElementById("category-bar");
    container.innerHTML = CATEGORIES.map(category => `
        <button class="category-btn ${category === currentCategory ? 'active' : ''}" 
                onclick="setCategory('${category}')">
            ${category}
        </button>
    `).join("");
}

function setCategory(category) {
    currentCategory = category;
    renderCategoryNavbar();
    renderMenuGrid();
}

function filterMenu() {
    const input = document.getElementById("menu-search");
    searchQuery = input.value.toLowerCase().trim();
    renderMenuGrid();
}

function renderMenuGrid() {
    const grid = document.getElementById("menu-grid");
    
    // Grouping logic for items with the same base name but different price/sizes
    const groupedItems = {};
    const suffixRegex = /^(.+?)(?:\s*(?:\((Reg|Med|Lrg|S|L|Small|Large|D|6\s*pcs|12\s*pcs|20\s*pcs|2\s*pcs|3\s*pcs|6\s*pcs|10\s*pcs|7\s*pcs)\)|-\s*(Half|Full)))\s*$/i;

    MENU_ITEMS.forEach(item => {
        const match = item.name.match(suffixRegex);
        let baseName = item.name;
        let suffix = "";

        if (match) {
            baseName = match[1].trim();
            suffix = (match[2] || match[3]).trim();
        }

        const key = `${baseName}_${item.category}`;

        if (!groupedItems[key]) {
            // Veg status determination
            const itemNameLower = baseName.toLowerCase();
            const itemCatLower = item.category.toLowerCase();
            const isVeg = !(
                itemCatLower.includes("non-veg") || 
                itemCatLower.includes("chicken") || 
                itemCatLower.includes("barbeque") || 
                itemCatLower.includes("grill") || 
                itemNameLower.includes("chicken") || 
                itemNameLower.includes("shawarma") || 
                itemNameLower.includes("egg") || 
                itemNameLower.includes("wings")
            );

            groupedItems[key] = {
                name: baseName,
                category: item.category,
                isVeg: isVeg,
                options: []
            };
        }

        groupedItems[key].options.push({
            id: item.id,
            suffix: suffix || "Regular",
            price: item.price
        });
    });

    const itemsList = Object.values(groupedItems).map(group => {
        group.options.sort((a, b) => a.price - b.price);
        return group;
    });

    // Filter grouped items
    const filtered = itemsList.filter(group => {
        const matchesCategory = currentCategory === "All" || group.category === currentCategory;
        const matchesSearch = group.name.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="no-results">No menu items found.</div>`;
        return;
    }

    grid.innerHTML = filtered.map(group => {
        let optionsHtml = "";

        if (group.options.length > 1) {
            optionsHtml = `
                <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; width: 100%;">
                    ${group.options.map(opt => `
                        <button class="btn btn-secondary" style="flex: 1; min-width: 80px; padding: 6px 8px; font-size: 0.75rem; border-radius: var(--radius-sm); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;" onclick="addToCart('${opt.id}')">
                            <span style="font-weight: 700; color: var(--text-secondary); text-transform: uppercase;">${opt.suffix}</span>
                            <span style="color: var(--primary); font-weight: 800; font-size: 0.85rem;">₹${opt.price}</span>
                        </button>
                    `).join("")}
                </div>
            `;
        } else {
            const opt = group.options[0];
            optionsHtml = `
                <div class="item-actions" style="width: 100%; display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                    <span class="item-price">₹${opt.price}</span>
                    <button class="btn-add-item" onclick="addToCart('${opt.id}')">+</button>
                </div>
            `;
        }

        return `
            <div class="menu-card">
                <div class="item-details" style="display: flex; flex-direction: column; height: 100%;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
                        <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: var(--text-muted);">${group.category}</span>
                        <span class="status-badge ${group.isVeg ? 'ready' : 'new'}" style="font-size: 0.65rem; padding: 2px 6px;">
                            ${group.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
                        </span>
                    </div>
                    <h4 style="margin-bottom: 8px; font-size: 1.1rem; font-weight: 700; flex-grow: 1;">${group.name}</h4>
                    <p style="margin-bottom: 12px; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.4;">Delicious ${group.category.toLowerCase()} speciality cooked fresh to order.</p>
                    ${optionsHtml}
                </div>
            </div>
        `;
    }).join("");
}

// ==========================================
// CART OPERATIONS
// ==========================================
function toggleCart(isOpen) {
    const drawer = document.getElementById("cart-drawer");
    if (isOpen) {
        drawer.classList.add("active");
        renderCartItems();
    } else {
        drawer.classList.remove("active");
    }
}

function addToCart(itemId) {
    cart[itemId] = (cart[itemId] || 0) + 1;
    updateCartIconCount();
    // Quick micro-animation feedback on the cart button
    const cartButton = document.querySelector(".btn-cart");
    cartButton.style.transform = "scale(1.2)";
    setTimeout(() => cartButton.style.transform = "scale(1)", 200);
}

// Helper function to update cart quantities from drawer
function updateCartQuantity(itemId, change) {
    const newQty = (cart[itemId] || 0) + change;
    if (newQty <= 0) {
        delete cart[itemId];
    } else {
        cart[itemId] = newQty;
    }
    updateCartIconCount();
    renderCartItems();
}

function updateCartIconCount() {
    const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    document.getElementById("cart-count").innerText = count;
}

function renderCartItems() {
    const container = document.getElementById("cart-items");
    let total = 0;

    const cartKeys = Object.keys(cart);
    if (cartKeys.length === 0) {
        container.innerHTML = `<div class="empty-cart-msg">Your cart is empty. Add delicious food from the menu!</div>`;
        document.getElementById("cart-total-amount").innerText = "₹0.00";
        return;
    }

    container.innerHTML = cartKeys.map(keyId => {
        const item = MENU_ITEMS.find(i => i.id === keyId);
        const qty = cart[keyId];
        const lineTotal = item.price * qty;
        total += lineTotal;

        return `
            <div class="cart-item">
                <div class="cart-item-details">
                    <h5>${item.name}</h5>
                    <p>₹${item.price} x ${qty}</p>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="updateCartQuantity('${item.id}', -1)">-</button>
                    <span class="qty-count">${qty}</span>
                    <button class="qty-btn" onclick="updateCartQuantity('${item.id}', 1)">+</button>
                </div>
                <div class="cart-item-price" style="font-weight: 700;">₹${lineTotal}</div>
            </div>
        `;
    }).join("");

    document.getElementById("cart-total-amount").innerText = `₹${total}`;
}

// Submit Order to kitchen
function submitOrder() {
    if (Object.keys(cart).length === 0) return;
    if (!currentTable) {
        alert("Please select a table to place an order.");
        return;
    }

    loadOrders();

    // Prepare items list
    const orderItems = [];
    let subtotal = 0;
    for (const itemId in cart) {
        const itemObj = MENU_ITEMS.find(i => i.id === itemId);
        const qty = cart[itemId];
        orderItems.push({
            id: itemId,
            name: itemObj.name,
            price: itemObj.price,
            qty: qty
        });
        subtotal += itemObj.price * qty;
    }

    // Build unique Order
    const newOrder = {
        id: "SS-" + Date.now(),
        tableNum: currentTable,
        items: orderItems,
        subtotal: subtotal,
        status: "New",
        timestamp: Date.now(),
        discountPercent: 0,
        gstAmount: 0,
        grandTotal: 0
    };

    orders.push(newOrder);
    saveOrders();
    
    // Clear cart
    cart = {};
    updateCartIconCount();
    toggleCart(false);

    // Show custom success screen modal
    document.getElementById("order-success-modal").classList.add("active");
}

function closeSuccessModal() {
    document.getElementById("order-success-modal").classList.remove("active");
}

// ==========================================
// KITCHEN QUEUE HANDLERS
// ==========================================
function renderKitchenQueue() {
    loadOrders();
    const listNew = document.getElementById("list-new");
    const listPreparing = document.getElementById("list-preparing");
    const listReady = document.getElementById("list-ready");

    const countNew = document.getElementById("count-new");
    const countPreparing = document.getElementById("count-preparing");
    const countReady = document.getElementById("count-ready");

    let newCount = 0;
    let prepCount = 0;
    let readyCount = 0;

    let htmlNew = "";
    let htmlPrep = "";
    let htmlReady = "";

    // Sort order: Oldest first so Kitchen cooks in order of receipt
    const sortedOrders = [...orders].sort((a, b) => a.timestamp - b.timestamp);

    sortedOrders.forEach(ord => {
        if (ord.status === "Billed") return; // Completed orders aren't shown in kitchen queue

        const formattedTime = new Date(ord.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const itemsHtml = ord.items.map(item => `
            <li class="ticket-item">
                <span>${item.name}</span>
                <strong>x${item.qty}</strong>
            </li>
        `).join("");

        let actionHtml = "";
        if (ord.status === "New") {
            newCount++;
            actionHtml = `<button class="btn-ticket-action btn-prep" onclick="updateOrderStatus('${ord.id}', 'Preparing')">Start Cooking 🧑‍🍳</button>`;
            htmlNew += `
                <div class="ticket-card">
                    <div class="ticket-header">
                        <strong>Table ${ord.tableNum}</strong>
                        <span class="ticket-time">${formattedTime}</span>
                    </div>
                    <ul class="ticket-items">${itemsHtml}</ul>
                    <div class="ticket-actions">${actionHtml}</div>
                </div>
            `;
        } else if (ord.status === "Preparing") {
            prepCount++;
            actionHtml = `<button class="btn-ticket-action btn-ready" onclick="updateOrderStatus('${ord.id}', 'Ready')">Mark Ready 🛎️</button>`;
            htmlPrep += `
                <div class="ticket-card">
                    <div class="ticket-header">
                        <strong>Table ${ord.tableNum}</strong>
                        <span class="ticket-time">${formattedTime}</span>
                    </div>
                    <ul class="ticket-items">${itemsHtml}</ul>
                    <div class="ticket-actions">${actionHtml}</div>
                </div>
            `;
        } else if (ord.status === "Ready") {
            readyCount++;
            htmlReady += `
                <div class="ticket-card">
                    <div class="ticket-header">
                        <strong>Table ${ord.tableNum}</strong>
                        <span class="ticket-time">${formattedTime}</span>
                    </div>
                    <ul class="ticket-items">${itemsHtml}</ul>
                    <div style="font-size: 0.8rem; color: var(--color-ready); font-weight: 700; text-align: center;">Waiting for Owner Checkout</div>
                </div>
            `;
        }
    });

    countNew.innerText = newCount;
    countPreparing.innerText = prepCount;
    countReady.innerText = readyCount;

    listNew.innerHTML = htmlNew || `<div class="empty-col-message" style="text-align: center; color: var(--text-muted); font-size: 0.85rem; padding: 20px 0;">No new tickets</div>`;
    listPreparing.innerHTML = htmlPrep || `<div class="empty-col-message" style="text-align: center; color: var(--text-muted); font-size: 0.85rem; padding: 20px 0;">No items cooking</div>`;
    listReady.innerHTML = htmlReady || `<div class="empty-col-message" style="text-align: center; color: var(--text-muted); font-size: 0.85rem; padding: 20px 0;">No orders ready</div>`;
}

function updateOrderStatus(orderId, newStatus) {
    loadOrders();
    const ord = orders.find(o => o.id === orderId);
    if (ord) {
        ord.status = newStatus;
        saveOrders();
        renderKitchenQueue();
    }
}

// ==========================================
// OWNER PORTAL DASHBOARD & BILLING
// ==========================================
function renderOwnerDashboard() {
    loadOrders();
    const grid = document.getElementById("owner-tables-grid");
    const statActive = document.getElementById("owner-stat-active");
    const statRevenue = document.getElementById("owner-stat-revenue");

    let activeCount = 0;
    let completedRevenue = 0;
    
    // Total completed revenue calculations
    orders.forEach(o => {
        if (o.status === "Billed") {
            completedRevenue += o.grandTotal || o.subtotal;
        } else {
            activeCount++;
        }
    });

    statActive.innerText = activeCount;
    statRevenue.innerText = `₹${completedRevenue.toFixed(2)}`;

    // Grouping orders by Table to easily generate bills
    const activeOrders = orders.filter(o => o.status !== "Billed");

    if (activeOrders.length === 0) {
        grid.innerHTML = `<div class="empty-dashboard-msg" style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 40px 0;">No active table orders.</div>`;
        return;
    }

    // Sort by table number
    activeOrders.sort((a, b) => a.tableNum - b.tableNum);

    grid.innerHTML = activeOrders.map(ord => {
        const itemSummary = ord.items.map(i => `${i.name} (${i.qty})`).join(", ");
        const formattedTime = new Date(ord.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const isActiveSelection = selectedBillOrderId === ord.id;

        return `
            <div class="billing-table-card ${isActiveSelection ? 'active' : ''}">
                <div class="table-card-header">
                    <strong>Table ${ord.tableNum}</strong>
                    <span class="status-badge ${ord.status.toLowerCase()}">${ord.status}</span>
                </div>
                <div class="table-card-body">
                    <p style="font-size: 0.85rem; margin-bottom: 8px; font-weight: 500;">${itemSummary}</p>
                    <div class="table-card-item">
                        <span>Items Total:</span>
                        <strong>₹${ord.subtotal}</strong>
                    </div>
                    <div class="table-card-item">
                        <span>Ordered:</span>
                        <span>${formattedTime}</span>
                    </div>
                </div>
                <div class="table-card-actions">
                    <button class="btn btn-secondary btn-block" onclick="selectOrderForBilling('${ord.id}')">
                        Generate Bill 🧾
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

function selectOrderForBilling(orderId) {
    selectedBillOrderId = orderId;
    
    // Toggle active classes in grid selection
    renderOwnerDashboard();

    // Show calculator pane
    document.getElementById("calc-empty-msg").classList.add("hidden");
    document.getElementById("calc-active-form").classList.remove("hidden");

    // Recalculate billing values
    recalculateInvoice();
}

function recalculateInvoice() {
    if (!selectedBillOrderId) return;
    loadOrders();
    const ord = orders.find(o => o.id === selectedBillOrderId);
    if (!ord) return;

    // Load discount inputs
    const discountInput = document.getElementById("calc-discount");
    let discountVal = parseFloat(discountInput.value) || 0;
    
    // Bounds clamping
    if (discountVal < 0) discountVal = 0;
    if (discountVal > 100) discountVal = 100;
    discountInput.value = discountVal;

    // Perform receipt mathematics
    const subtotal = ord.subtotal;
    const discountAmt = (subtotal * discountVal) / 100;
    const taxedBase = subtotal - discountAmt;
    const gstAmt = taxedBase * 0.18; // 18% standard GST
    const grandTotal = taxedBase + gstAmt;

    // Fill Sidebar Form details
    document.getElementById("calc-table-badge").innerText = `Table ${ord.tableNum}`;
    document.getElementById("calc-status-badge").innerText = ord.status;
    document.getElementById("calc-status-badge").className = `status-badge ${ord.status.toLowerCase()}`;
    
    // Show item list summary
    const itemsListContainer = document.getElementById("calc-items-list");
    itemsListContainer.innerHTML = ord.items.map(i => `
        <div class="invoice-item-row">
            <span>${i.name} x${i.qty}</span>
            <span>₹${i.price * i.qty}</span>
        </div>
    `).join("");

    // Output totals
    document.getElementById("bill-subtotal").innerText = `₹${subtotal.toFixed(2)}`;
    document.getElementById("bill-discount").innerText = `-₹${discountAmt.toFixed(2)}`;
    document.getElementById("bill-gst").innerText = `₹${gstAmt.toFixed(2)}`;
    document.getElementById("bill-grand").innerText = `₹${grandTotal.toFixed(2)}`;

    // Enable/Disable print button based on readiness
    const printBtn = document.getElementById("btn-print-bill");
    if (printBtn) {
        if (ord.status === "Ready") {
            printBtn.disabled = false;
            printBtn.innerText = "Generate & Print Bill";
            printBtn.style.opacity = "1";
            printBtn.style.cursor = "pointer";
        } else {
            printBtn.disabled = true;
            printBtn.innerText = `Waiting for Kitchen (Status: ${ord.status})`;
            printBtn.style.opacity = "0.6";
            printBtn.style.cursor = "not-allowed";
        }
    }
}

// ==========================================
// RECEIPT PRINT MODAL WINDOW
// ==========================================
function openReceiptPrintModal() {
    if (!selectedBillOrderId) return;
    loadOrders();
    const ord = orders.find(o => o.id === selectedBillOrderId);
    if (!ord) return;

    if (ord.status !== "Ready") {
        alert("This order is not ready yet! It can only be billed after the kitchen marks it as Ready.");
        return;
    }

    // Grab values calculated in sidebar inputs
    const discountInput = document.getElementById("calc-discount");
    const discountVal = parseFloat(discountInput.value) || 0;

    const subtotal = ord.subtotal;
    const discountAmt = (subtotal * discountVal) / 100;
    const taxedBase = subtotal - discountAmt;
    const gstAmt = taxedBase * 0.18;
    const grandTotal = taxedBase + gstAmt;

    // Save final checkout totals inside order object
    ord.discountPercent = discountVal;
    ord.gstAmount = gstAmt;
    ord.grandTotal = grandTotal;

    // Populate Print Receipt details
    document.getElementById("receipt-table-num").innerText = ord.tableNum;
    document.getElementById("receipt-date").innerText = new Date(ord.timestamp).toLocaleDateString([], { dateStyle: 'medium' });
    document.getElementById("receipt-invoice-id").innerText = ord.id;

    // Populate items list
    const itemsBody = document.getElementById("receipt-items-body");
    itemsBody.innerHTML = ord.items.map(i => `
        <tr>
            <td>${i.name}</td>
            <td>${i.qty}</td>
            <td>₹${i.price}</td>
            <td class="text-right">₹${i.price * i.qty}</td>
        </tr>
    `).join("");

    // Populate summary total boxes
    document.getElementById("receipt-subtotal").innerText = `₹${subtotal.toFixed(2)}`;
    
    const discountRow = document.getElementById("receipt-discount-row");
    if (discountAmt > 0) {
        discountRow.classList.remove("hidden");
        document.getElementById("receipt-discount").innerText = `-₹${discountAmt.toFixed(2)}`;
    } else {
        discountRow.classList.add("hidden");
    }
    
    document.getElementById("receipt-gst").innerText = `₹${gstAmt.toFixed(2)}`;
    document.getElementById("receipt-grand").innerText = `₹${grandTotal.toFixed(2)}`;

    // Display modal
    document.getElementById("receipt-modal").classList.add("active");
}

function closeReceiptModal() {
    document.getElementById("receipt-modal").classList.remove("active");
}

function printReceipt() {
    // Execute default browser window print
    window.print();
    
    // Mark order as completed / billed so it is archived and free the table
    if (selectedBillOrderId) {
        loadOrders();
        const ord = orders.find(o => o.id === selectedBillOrderId);
        if (ord) {
            ord.status = "Billed";
            saveOrders();
        }
    }

    // Reset layout
    closeReceiptModal();
    selectedBillOrderId = null;
    document.getElementById("calc-active-form").classList.add("hidden");
    document.getElementById("calc-empty-msg").classList.remove("hidden");
    
    renderOwnerDashboard();
}
