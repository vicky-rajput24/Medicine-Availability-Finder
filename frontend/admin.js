// ===================================================
// MEDIFINDER ADMIN DASHBOARD JAVASCRIPT ENGINE
// ===================================================

document.addEventListener("DOMContentLoaded", async function () {
    if (window.MediFinderApi) {
        try {
            await Promise.allSettled([
                MediFinderApi.medicines.getAll(),
                MediFinderApi.pharmacies.getAll(),
                MediFinderApi.auth.getCustomers(),
                MediFinderApi.reservations.getAll(),
                MediFinderApi.orders.getAll(),
                MediFinderApi.payments.getAll(),
                MediFinderApi.admin.getComplaints(),
                MediFinderApi.admin.getBroadcasts(),
                MediFinderApi.admin.getLogs(),
                MediFinderApi.admin.getSettings()
            ]);
        } catch (e) {
            console.log("[MediFinder API] Admin load sync:", e);
        }
    }
    initAdminData();
    updateSidebarBadges();
    renderDashboard();
    renderProfile();
    renderSettings();
});

// Central Log Function
function logActivity(actor, type, description) {
    let logs = JSON.parse(localStorage.getItem("adminActivityLogs")) || [];
    logs.unshift({
        id: Date.now(),
        timestamp: new Date().toLocaleString(),
        actor: actor || "Super Admin",
        type: type,
        description: description,
        ip: "192.168.1." + Math.floor(10 + Math.random() * 80)
    });
    // Keep last 100 logs
    if (logs.length > 100) logs = logs.slice(0, 100);
    localStorage.setItem("adminActivityLogs", JSON.stringify(logs));

    if (window.MediFinderApi) {
        MediFinderApi.admin.logActivity("admin@gmail.com", type, description).catch(e => {});
    }
}

// ===================================================
// DATA INITIALIZATION & SEEDING
// ===================================================
function initAdminData() {
    // 1. Check Admin Auth
    const isLoggedIn = localStorage.getItem("adminLoggedIn");
    if (isLoggedIn !== "true") {
        // If testing directly, auto-set for convenience or prompt
        localStorage.setItem("adminLoggedIn", "true");
        logActivity("System", "Login", "Admin session automatically authenticated for workspace review.");
    }

    // 2. Seed Default Customers if empty
    let customers = JSON.parse(localStorage.getItem("customers")) || [];
    if (customers.length === 0) {
        customers = [
            { name: "Rahul Sharma", email: "rahul.sharma@gmail.com", mobile: "9876543210", status: "Active", joined: "2026-10-12" },
            { name: "Pooja Verma", email: "pooja.v@gmail.com", mobile: "9811223344", status: "Active", joined: "2026-10-15" },
            { name: "Amit Patel", email: "amit.patel@gmail.com", mobile: "9723456789", status: "Active", joined: "2026-10-20" },
            { name: "Neha Gupta", email: "neha.gupta@gmail.com", mobile: "9988776655", status: "Blocked", joined: "2026-10-22" }
        ];
        localStorage.setItem("customers", JSON.stringify(customers));
    }

    // 3. Seed Orders if empty
    let orders = JSON.parse(localStorage.getItem("adminOrders")) || [];
    if (orders.length === 0) {
        orders = [
            { id: "ORD-9102", customer: "Rahul Sharma", items: "Paracetamol 650mg (Qty: 2)", address: "Sector 14, Near City Hospital", store: "Apollo Pharmacy", status: "Dispatched", date: "2026-11-05" },
            { id: "ORD-9103", customer: "Pooja Verma", items: "Azithromycin 500mg (Qty: 1)", address: "Flat 402, Sunshine Heights", store: "MedPlus", status: "Delivered", date: "2026-11-06" },
            { id: "ORD-9104", customer: "Amit Patel", items: "Cetirizine 10mg (Qty: 3)", address: "Plot 88, Green Park", store: "Wellness Forever", status: "Out for Delivery", date: "2026-11-06" }
        ];
        localStorage.setItem("adminOrders", JSON.stringify(orders));
    }

    // 4. Seed Support Tickets if empty
    let complaints = JSON.parse(localStorage.getItem("adminComplaints")) || [];
    if (complaints.length === 0) {
        complaints = [
            { id: "TKT-101", userType: "Customer", userName: "Rahul Sharma (rahul.sharma@gmail.com)", subject: "Payment verified but pickup delay", priority: "Medium", status: "Open", date: "2026-11-06" },
            { id: "TKT-102", userType: "Pharmacy", userName: "MedPlus Manager (medplus@gmail.com)", subject: "Stock sync discrepancy after reservation", priority: "High", status: "In Progress", date: "2026-11-05" },
            { id: "TKT-103", userType: "Customer", userName: "Sunil Joshi (sunil@gmail.com)", subject: "Prescription query for antibiotic", priority: "Low", status: "Resolved", date: "2026-11-04" }
        ];
        localStorage.setItem("adminComplaints", JSON.stringify(complaints));
    }

    // 5. Seed Broadcasts if empty
    let broadcasts = JSON.parse(localStorage.getItem("adminBroadcasts")) || [];
    if (broadcasts.length === 0) {
        broadcasts = [
            { id: "BC-1", audience: "All Users", title: "Direct UPI Payments Live", message: "Customers can now pay directly via PhonePe, Google Pay & Paytm.", date: "2026-11-06" },
            { id: "BC-2", audience: "Pharmacies Only", title: "Monthly Inventory Audit", message: "Please ensure all expiry dates and batch quantities are updated.", date: "2026-11-01" }
        ];
        localStorage.setItem("adminBroadcasts", JSON.stringify(broadcasts));
    }

    // 6. Seed Activity Logs if empty
    let logs = JSON.parse(localStorage.getItem("adminActivityLogs")) || [];
    if (logs.length === 0) {
        logs = [
            { id: 1, timestamp: new Date().toLocaleString(), actor: "Super Admin", type: "Security", description: "Admin dashboard accessed.", ip: "127.0.0.1" },
            { id: 2, timestamp: new Date(Date.now() - 3600000).toLocaleString(), actor: "System", type: "Payment", description: "UPI QR Payment Gateway module synchronized.", ip: "127.0.0.1" },
            { id: 3, timestamp: new Date(Date.now() - 7200000).toLocaleString(), actor: "Apollo Pharmacy", type: "Inventory", description: "Updated stock for Paracetamol 650mg.", ip: "192.168.1.45" }
        ];
        localStorage.setItem("adminActivityLogs", JSON.stringify(logs));
    }
}

// ===================================================
// NAVIGATION & SECTION SWITCHER
// ===================================================
const sectionTitles = {
    dashboard: { title: "Dashboard Overview", subtitle: "Real-time health of MediFinder Platform" },
    customers: { title: "Customer Management", subtitle: "Inspect user accounts, verification, and orders" },
    pharmacies: { title: "Pharmacy Management", subtitle: "Partner store onboarding, verification, and UPI IDs" },
    medicines: { title: "Medicine Management", subtitle: "Global drug inventory, pricing, batch expiry, and stock" },
    reservations: { title: "Reservation Management", subtitle: "Real-time customer bookings across all partner stores" },
    orders: { title: "Order Management", subtitle: "Fulfillment stages, courier tracking, and delivery timelines" },
    payments: { title: "Payment Management", subtitle: "UPI QR transactions, UTR numbers, and COD cashflows" },
    reports: { title: "Reports & Analytics", subtitle: "Platform revenue, top sellers, and inventory turnover" },
    complaints: { title: "Complaints & Support", subtitle: "Customer service desk, user tickets, and resolution log" },
    notifications: { title: "Broadcast Notifications", subtitle: "Global announcements for customers and store partners" },
    security: { title: "Security & Activity Logs", subtitle: "Timestamped audit trail of administrative operations" },
    settings: { title: "Platform Settings", subtitle: "Global commission, default UPI ID, and operational controls" },
    profile: { title: "Admin Profile", subtitle: "Super admin credentials and security settings" }
};

function switchSection(sectionId) {
    // Hide all sections
    document.querySelectorAll(".admin-section").forEach(sec => sec.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));

    // Activate selected
    const targetSection = document.getElementById("section-" + sectionId);
    if (targetSection) targetSection.classList.add("active");

    // Activate nav item
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        if (item.getAttribute("onclick")?.includes(sectionId)) {
            item.classList.add("active");
        }
    });

    // Update Title
    const titleInfo = sectionTitles[sectionId] || { title: "Admin Console", subtitle: "Platform Controls" };
    document.getElementById("pageTitle").textContent = titleInfo.title;
    document.getElementById("pageSubtitle").textContent = titleInfo.subtitle;

    // Trigger Section Refresh
    switch (sectionId) {
        case "dashboard": renderDashboard(); break;
        case "customers": renderCustomers(); break;
        case "pharmacies": renderPharmacies(); break;
        case "medicines": renderMedicines(); break;
        case "reservations": renderReservations(); break;
        case "orders": renderOrders(); break;
        case "payments": renderPayments(); break;
        case "reports": renderReports(); break;
        case "complaints": renderComplaints(); break;
        case "notifications": renderNotifications(); break;
        case "security": renderActivityLogs(); break;
        case "settings": renderSettings(); break;
        case "profile": renderProfile(); break;
    }

    // Close mobile sidebar if open
    document.getElementById("adminSidebar")?.classList.remove("show");
    document.getElementById("sidebarOverlay")?.classList.remove("show");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleSidebar() {
    const sidebar = document.getElementById("adminSidebar");
    const overlay = document.getElementById("sidebarOverlay");
    if (sidebar) sidebar.classList.toggle("show");
    if (overlay) overlay.classList.toggle("show");
}

function updateSidebarBadges() {
    const customers = JSON.parse(localStorage.getItem("customers")) || [];
    const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    const complaints = JSON.parse(localStorage.getItem("adminComplaints")) || [];

    // Distinct pharmacies
    const pharmacySet = new Set(medicines.map(m => m.pharmacyName || "Apollo Pharmacy"));

    const cCount = document.getElementById("sidebarCustomerCount");
    const pCount = document.getElementById("sidebarPharmacyCount");
    const mCount = document.getElementById("sidebarMedicineCount");
    const rCount = document.getElementById("sidebarReservationCount");
    const cmpCount = document.getElementById("sidebarComplaintsCount");

    if (cCount) cCount.textContent = customers.length;
    if (pCount) pCount.textContent = Math.max(1, pharmacySet.size);
    if (mCount) mCount.textContent = medicines.length;
    if (rCount) rCount.textContent = reservations.length;
    if (cmpCount) cmpCount.textContent = complaints.filter(c => c.status !== "Resolved").length;
}

// ===================================================
// 1. DASHBOARD OVERVIEW LOGIC
// ===================================================
function renderDashboard() {
    const customers = JSON.parse(localStorage.getItem("customers")) || [];
    const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    const sales = JSON.parse(localStorage.getItem("sales")) || [];

    // Distinct pharmacies
    const pharmacySet = new Set();
    medicines.forEach(m => { if (m.pharmacyName) pharmacySet.add(m.pharmacyName); });
    if (pharmacySet.size === 0) pharmacySet.add("Apollo Pharmacy");

    // Revenue calculations
    let totalRevenue = 0;
    let upiTotal = 0;
    let codTotal = 0;

    reservations.forEach(r => {
        const amt = Number(r.totalAmount) || (Number(r.price) * Number(r.quantity)) || 0;
        if (r.paymentStatus === "Paid" || r.status === "Accepted") {
            totalRevenue += amt;
        }
        if (r.paymentMethod?.includes("UPI")) {
            upiTotal += amt;
        } else {
            codTotal += amt;
        }
    });

    sales.forEach(s => {
        const amt = (Number(s.price) || 0) * (Number(s.quantity) || 1);
        totalRevenue += amt;
        codTotal += amt;
    });

    // Low stock
    const lowStock = medicines.filter(m => Number(m.stock) <= 10).length;

    // Update KPI UI
    document.getElementById("statTotalCustomers").textContent = customers.length;
    document.getElementById("statTotalPharmacies").textContent = pharmacySet.size;
    document.getElementById("statTotalMedicines").textContent = medicines.length;
    document.getElementById("statTotalReservations").textContent = reservations.length;
    document.getElementById("statTotalRevenue").textContent = "₹" + totalRevenue.toLocaleString("en-IN");
    document.getElementById("statLowStockCount").textContent = lowStock;

    // Reservation breakdown
    const totalRes = reservations.length || 1;
    const acceptedCount = reservations.filter(r => r.status === "Accepted").length;
    const pendingCount = reservations.filter(r => r.status === "Pending" || !r.status).length;
    const rejectedCount = reservations.filter(r => r.status === "Rejected").length;

    const accPct = Math.round((acceptedCount / totalRes) * 100);
    const pendPct = Math.round((pendingCount / totalRes) * 100);
    const rejPct = Math.round((rejectedCount / totalRes) * 100);

    document.getElementById("progAcceptedPct").textContent = accPct + "% (" + acceptedCount + ")";
    document.getElementById("progPendingPct").textContent = pendPct + "% (" + pendingCount + ")";
    document.getElementById("progRejectedPct").textContent = rejPct + "% (" + rejectedCount + ")";
    document.getElementById("progAcceptedBar").style.width = accPct + "%";
    document.getElementById("progPendingBar").style.width = pendPct + "%";
    document.getElementById("progRejectedBar").style.width = rejPct + "%";

    // Payment breakdown
    document.getElementById("dashUpiTotal").textContent = "₹" + upiTotal.toLocaleString("en-IN");
    document.getElementById("dashCodTotal").textContent = "₹" + codTotal.toLocaleString("en-IN");

    const totalPayVolume = (upiTotal + codTotal) || 1;
    document.getElementById("dashUpiBar").style.width = Math.round((upiTotal / totalPayVolume) * 100) + "%";
    document.getElementById("dashCodBar").style.width = Math.round((codTotal / totalPayVolume) * 100) + "%";

    // Recent 5 Reservations table
    const tableBody = document.getElementById("dashRecentReservationsTable");
    if (!tableBody) return;
    tableBody.innerHTML = "";

    const recent = reservations.slice().reverse().slice(0, 5);
    if (recent.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" class="empty-state">No reservations recorded yet.</td></tr>`;
        return;
    }

    recent.forEach(r => {
        const total = r.totalAmount || ((Number(r.price) || 0) * (Number(r.quantity) || 1));
        const statusBadge = r.status === "Accepted"
            ? `<span class="badge badge-success">Accepted</span>`
            : r.status === "Rejected"
            ? `<span class="badge badge-danger">Rejected</span>`
            : `<span class="badge badge-warning">Pending</span>`;

        tableBody.innerHTML += `
            <tr>
                <td><strong>${r.customer || "Guest"}</strong></td>
                <td>${r.medicine}</td>
                <td>${r.quantity}</td>
                <td>${r.pharmacyName || "Pharmacy"}</td>
                <td><strong>₹${total}</strong></td>
                <td>${r.paymentMethod || "COD"}</td>
                <td>${statusBadge}</td>
            </tr>
        `;
    });
}

// ===================================================
// 2. CUSTOMER MANAGEMENT LOGIC
// ===================================================
function renderCustomers() {
    const customers = JSON.parse(localStorage.getItem("customers")) || [];
    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    const tableBody = document.getElementById("customersTableBody");
    if (!tableBody) return;
    tableBody.innerHTML = "";

    if (customers.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="fa-solid fa-users"></i><h4>No customers found</h4></td></tr>`;
        return;
    }

    customers.forEach((c, idx) => {
        const userOrders = reservations.filter(r => r.customerEmail === c.email || r.customer === c.name).length;
        const status = c.status || "Active";
        const statusBadge = status === "Active"
            ? `<span class="badge badge-success"><i class="fa-solid fa-circle-check"></i> Active</span>`
            : `<span class="badge badge-danger"><i class="fa-solid fa-ban"></i> Blocked</span>`;

        const blockBtnText = status === "Active" ? "Block" : "Activate";
        const blockBtnIcon = status === "Active" ? "fa-ban" : "fa-check";

        tableBody.innerHTML += `
            <tr>
                <td>
                    <strong>${c.name}</strong>
                    <br><small style="color:var(--dark-muted);">Joined: ${c.joined || "Recent"}</small>
                </td>
                <td>${c.email}</td>
                <td>${c.mobile || "N/A"}</td>
                <td><strong>${userOrders}</strong> Orders</td>
                <td>${statusBadge}</td>
                <td>
                    <div class="table-actions">
                        <button class="btn-action btn-edit" title="${blockBtnText} Account" onclick="toggleCustomerBlock('${c.email}')">
                            <i class="fa-solid ${blockBtnIcon}"></i>
                        </button>
                        <button class="btn-action btn-delete" title="Delete Customer" onclick="deleteCustomer('${c.email}')">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
    updateSidebarBadges();
}

function filterCustomers() {
    const search = document.getElementById("customerSearchInput").value.toLowerCase().trim();
    const statusFilter = document.getElementById("customerStatusFilter").value.toLowerCase();
    const rows = document.querySelectorAll("#customersTableBody tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        const matchesSearch = search === "" || text.includes(search);
        const matchesStatus = statusFilter === "all" || text.includes(statusFilter);
        row.style.display = (matchesSearch && matchesStatus) ? "" : "none";
    });
}

function toggleCustomerBlock(email) {
    let customers = JSON.parse(localStorage.getItem("customers")) || [];
    const cust = customers.find(c => c.email === email);
    if (!cust) return;

    cust.status = (cust.status === "Blocked") ? "Active" : "Blocked";
    localStorage.setItem("customers", JSON.stringify(customers));
    logActivity("Admin", "User", `${cust.name} account status changed to ${cust.status}.`);
    renderCustomers();
    alert(`Customer ${cust.name} is now ${cust.status}.`);
}

function deleteCustomer(email) {
    if (!confirm(`Are you sure you want to delete customer (${email})?`)) return;
    let customers = JSON.parse(localStorage.getItem("customers")) || [];
    customers = customers.filter(c => c.email !== email);
    localStorage.setItem("customers", JSON.stringify(customers));
    logActivity("Admin", "User", `Customer account ${email} deleted.`);
    renderCustomers();
    alert("Customer deleted successfully.");
}

function handleAddCustomer(e) {
    e.preventDefault();
    const name = document.getElementById("newCustomerName").value.trim();
    const mobile = document.getElementById("newCustomerMobile").value.trim();
    const email = document.getElementById("newCustomerEmail").value.trim().toLowerCase();
    const password = document.getElementById("newCustomerPass").value;

    let customers = JSON.parse(localStorage.getItem("customers")) || [];
    if (customers.some(c => c.email === email)) {
        alert("A customer with this email already exists!");
        return;
    }

    customers.push({
        name: name,
        mobile: mobile,
        email: email,
        password: password,
        status: "Active",
        joined: new Date().toISOString().split("T")[0]
    });

    localStorage.setItem("customers", JSON.stringify(customers));
    logActivity("Admin", "User", `Manually added customer: ${name} (${email})`);
    closeModal("addCustomerModal");
    e.target.reset();
    renderCustomers();
    alert("New customer added successfully! ✅");
}

// ===================================================
// 3. PHARMACY MANAGEMENT LOGIC
// ===================================================
function getPharmaciesList() {
    const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const customPharmacies = JSON.parse(localStorage.getItem("adminPharmacies")) || [];
    const map = new Map();

    // From medicines
    medicines.forEach(m => {
        const name = m.pharmacyName || "Apollo Pharmacy";
        if (!map.has(name)) {
            map.set(name, {
                name: name,
                email: (name.toLowerCase().replace(/[^a-z0-9]/g, '') + "@gmail.com"),
                medCount: 0,
                upiId: m.pharmacyUpiId || localStorage.getItem("pharmacyUpiId") || "medifinder@upi",
                status: "Verified"
            });
        }
        map.get(name).medCount++;
    });

    // Custom pharmacies
    customPharmacies.forEach(p => {
        if (!map.has(p.name)) {
            map.set(p.name, p);
        }
    });

    if (map.size === 0) {
        map.set("Apollo Pharmacy", {
            name: "Apollo Pharmacy",
            email: "apollo@gmail.com",
            medCount: 0,
            upiId: "apollopharmacy@upi",
            status: "Verified"
        });
    }

    return Array.from(map.values());
}

function renderPharmacies() {
    const list = getPharmaciesList();
    const tableBody = document.getElementById("pharmacyTableBody");
    if (!tableBody) return;
    tableBody.innerHTML = "";

    list.forEach(p => {
        const badge = p.status === "Verified"
            ? `<span class="badge badge-success"><i class="fa-solid fa-circle-check"></i> Verified</span>`
            : `<span class="badge badge-warning"><i class="fa-solid fa-clock"></i> Pending Approval</span>`;

        tableBody.innerHTML += `
            <tr>
                <td><strong>🏥 ${p.name}</strong></td>
                <td>${p.email}</td>
                <td><span class="badge badge-info">${p.medCount} Medicines</span></td>
                <td><code>${p.upiId || "medifinder@upi"}</code></td>
                <td>${badge}</td>
                <td>
                    <div class="table-actions">
                        <button class="btn-action btn-success" title="Toggle Verification" onclick="togglePharmacyVerification('${p.name}')">
                            <i class="fa-solid fa-certificate"></i>
                        </button>
                        <button class="btn-action btn-view" title="Filter Medicines" onclick="filterMedicinesByPharmacy('${p.name}')">
                            <i class="fa-solid fa-pills"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
}

function filterPharmacies() {
    const search = document.getElementById("pharmacySearchInput").value.toLowerCase().trim();
    const statusFilter = document.getElementById("pharmacyStatusFilter").value.toLowerCase();
    const rows = document.querySelectorAll("#pharmacyTableBody tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        const matchesSearch = search === "" || text.includes(search);
        const matchesStatus = statusFilter === "all" || text.includes(statusFilter);
        row.style.display = (matchesSearch && matchesStatus) ? "" : "none";
    });
}

function togglePharmacyVerification(name) {
    let custom = JSON.parse(localStorage.getItem("adminPharmacies")) || [];
    let p = custom.find(item => item.name === name);
    if (!p) {
        p = { name: name, email: name.toLowerCase() + "@gmail.com", medCount: 0, upiId: "medifinder@upi", status: "Verified" };
        custom.push(p);
    }
    p.status = (p.status === "Verified") ? "Pending Approval" : "Verified";
    localStorage.setItem("adminPharmacies", JSON.stringify(custom));
    logActivity("Admin", "Pharmacy", `Pharmacy verification updated for ${name} to ${p.status}.`);
    renderPharmacies();
    alert(`Pharmacy ${name} is now: ${p.status}`);
}

function handleAddPharmacy(e) {
    e.preventDefault();
    const name = document.getElementById("newPharmacyName").value.trim();
    const email = document.getElementById("newPharmacyEmail").value.trim().toLowerCase();
    const mobile = document.getElementById("newPharmacyMobile").value.trim();
    const upi = document.getElementById("newPharmacyUpi").value.trim();

    let custom = JSON.parse(localStorage.getItem("adminPharmacies")) || [];
    if (custom.some(p => p.name.toLowerCase() === name.toLowerCase())) {
        alert("A pharmacy with this name is already registered!");
        return;
    }

    custom.push({
        name: name,
        email: email,
        mobile: mobile,
        upiId: upi || "medifinder@upi",
        medCount: 0,
        status: "Verified"
    });

    localStorage.setItem("adminPharmacies", JSON.stringify(custom));
    logActivity("Admin", "Pharmacy", `Onboarded new pharmacy: ${name} (${email})`);
    closeModal("addPharmacyModal");
    e.target.reset();
    renderPharmacies();
    alert(`Pharmacy ${name} onboarded successfully! ✅`);
}

function filterMedicinesByPharmacy(pharmacyName) {
    switchSection("medicines");
    const dropdown = document.getElementById("medicinePharmacyFilter");
    if (dropdown) {
        dropdown.value = pharmacyName;
        filterMedicines();
    }
}

// ===================================================
// 4. MEDICINE MANAGEMENT LOGIC
// ===================================================
function renderMedicines() {
    const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const tableBody = document.getElementById("medicinesTableBody");
    const pharmacyFilter = document.getElementById("medicinePharmacyFilter");
    const newMedPharmacy = document.getElementById("newMedPharmacy");

    if (!tableBody) return;
    tableBody.innerHTML = "";

    // Populate pharmacy options in filter
    const pharmacies = getPharmaciesList();
    if (pharmacyFilter) {
        pharmacyFilter.innerHTML = `<option value="all">All Pharmacies</option>`;
        pharmacies.forEach(p => {
            pharmacyFilter.innerHTML += `<option value="${p.name}">${p.name}</option>`;
        });
    }

    if (newMedPharmacy) {
        newMedPharmacy.innerHTML = "";
        pharmacies.forEach(p => {
            newMedPharmacy.innerHTML += `<option value="${p.name}">${p.name}</option>`;
        });
    }

    if (medicines.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="8" class="empty-state"><i class="fa-solid fa-pills"></i><h4>No medicines in database</h4></td></tr>`;
        return;
    }

    medicines.forEach((m, idx) => {
        const stock = Number(m.stock) || 0;
        let stockBadge = "";
        if (stock === 0) stockBadge = `<span class="badge badge-danger">Out of Stock</span>`;
        else if (stock <= 10) stockBadge = `<span class="badge badge-warning">Low (${stock})</span>`;
        else stockBadge = `<span class="badge badge-success">Available (${stock})</span>`;

        tableBody.innerHTML += `
            <tr>
                <td><strong>${m.name}</strong></td>
                <td>${m.company || "N/A"}</td>
                <td>🏥 ${m.pharmacyName || "Pharmacy"}</td>
                <td><strong>₹${m.price}</strong></td>
                <td>${m.stock}</td>
                <td>${m.expiry || "N/A"}</td>
                <td>${stockBadge}</td>
                <td>
                    <div class="table-actions">
                        <button class="btn-action btn-edit" title="Edit Medicine" onclick="openEditMedicine('${m.id}')">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="btn-action btn-delete" title="Delete Medicine" onclick="deleteMedicineAdmin('${m.id}')">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
    updateSidebarBadges();
}

function filterMedicines() {
    const search = document.getElementById("medicineSearchInput")?.value.toLowerCase().trim() || "";
    const pharmacyFilter = document.getElementById("medicinePharmacyFilter")?.value || "all";
    const stockFilter = document.getElementById("medicineStockFilter")?.value || "all";
    const rows = document.querySelectorAll("#medicinesTableBody tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        const matchesSearch = search === "" || text.includes(search);
        const matchesPharmacy = pharmacyFilter === "all" || text.includes(pharmacyFilter.toLowerCase());

        let matchesStock = true;
        if (stockFilter === "available") matchesStock = text.includes("available");
        else if (stockFilter === "low") matchesStock = text.includes("low");
        else if (stockFilter === "out") matchesStock = text.includes("out of stock");

        row.style.display = (matchesSearch && matchesPharmacy && matchesStock) ? "" : "none";
    });
}

function handleAddMedicine(e) {
    e.preventDefault();
    const name = document.getElementById("newMedName").value.trim();
    const company = document.getElementById("newMedCompany").value.trim();
    const pharmacy = document.getElementById("newMedPharmacy").value;
    const price = Number(document.getElementById("newMedPrice").value);
    const stock = Number(document.getElementById("newMedStock").value);
    const expiry = document.getElementById("newMedExpiry").value;

    let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    medicines.push({
        id: Date.now(),
        name: name,
        company: company,
        pharmacyName: pharmacy,
        price: price,
        stock: stock,
        expiry: expiry,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500"
    });

    localStorage.setItem("medicines", JSON.stringify(medicines));
    logActivity("Admin", "Inventory", `Added medicine: ${name} (Stock: ${stock}, ₹${price}) to ${pharmacy}`);
    closeModal("addMedicineModal");
    e.target.reset();
    renderMedicines();
    alert("Medicine added to catalog successfully! 💊");
}

function openEditMedicine(id) {
    const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const med = medicines.find(m => String(m.id) === String(id));
    if (!med) return;

    document.getElementById("editMedId").value = med.id;
    document.getElementById("editMedName").value = med.name;
    document.getElementById("editMedCompany").value = med.company || "";
    document.getElementById("editMedPrice").value = med.price;
    document.getElementById("editMedStock").value = med.stock;
    document.getElementById("editMedExpiry").value = med.expiry || "";

    openModal("editMedicineModal");
}

function handleSaveEditMedicine(e) {
    e.preventDefault();
    const id = document.getElementById("editMedId").value;
    let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const med = medicines.find(m => String(m.id) === String(id));
    if (!med) return;

    med.name = document.getElementById("editMedName").value.trim();
    med.company = document.getElementById("editMedCompany").value.trim();
    med.price = Number(document.getElementById("editMedPrice").value);
    med.stock = Number(document.getElementById("editMedStock").value);
    med.expiry = document.getElementById("editMedExpiry").value;

    localStorage.setItem("medicines", JSON.stringify(medicines));
    logActivity("Admin", "Inventory", `Updated medicine: ${med.name} (Stock: ${med.stock}, ₹${med.price})`);
    closeModal("editMedicineModal");
    renderMedicines();
    alert("Medicine updated successfully! ✅");
}

function deleteMedicineAdmin(id) {
    if (!confirm("Are you sure you want to remove this medicine from catalog?")) return;
    let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const med = medicines.find(m => String(m.id) === String(id));
    medicines = medicines.filter(m => String(m.id) !== String(id));

    localStorage.setItem("medicines", JSON.stringify(medicines));
    logActivity("Admin", "Inventory", `Deleted medicine ID ${id} (${med?.name || 'Unknown'})`);
    renderMedicines();
    alert("Medicine deleted from catalog.");
}

// ===================================================
// 5. RESERVATION MANAGEMENT LOGIC
// ===================================================
function renderReservations() {
    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    const tableBody = document.getElementById("reservationsTableBody");
    if (!tableBody) return;
    tableBody.innerHTML = "";

    if (reservations.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="9" class="empty-state"><i class="fa-solid fa-calendar-check"></i><h4>No customer reservations recorded</h4></td></tr>`;
        return;
    }

    reservations.slice().reverse().forEach((r, idx) => {
        const total = r.totalAmount || ((Number(r.price) || 0) * (Number(r.quantity) || 1));
        const status = r.status || "Pending";
        const statusBadge = status === "Accepted"
            ? `<span class="badge badge-success">Accepted</span>`
            : status === "Rejected"
            ? `<span class="badge badge-danger">Rejected</span>`
            : `<span class="badge badge-warning">Pending</span>`;

        const isPaid = r.paymentStatus === "Paid";
        const payBadge = isPaid
            ? `<span class="badge badge-success">✅ Paid (${r.paymentMethod || 'UPI'})</span>`
            : `<span class="badge badge-warning">⏳ Pending (${r.paymentMethod || 'COD'})</span>`;

        tableBody.innerHTML += `
            <tr>
                <td><code>RES-${r.id ? String(r.id).slice(-4) : idx + 1}</code></td>
                <td><strong>${r.customer}</strong><br><small>${r.mobile}</small></td>
                <td>${r.medicine}</td>
                <td>${r.quantity}</td>
                <td>${r.pharmacyName || "Pharmacy"}</td>
                <td><strong>₹${total}</strong></td>
                <td>${payBadge}</td>
                <td>${statusBadge}</td>
                <td>
                    <div class="table-actions">
                        <button class="btn-action btn-success" title="Accept" onclick="updateReservationStatusAdmin('${r.id}', 'Accepted')">
                            <i class="fa-solid fa-check"></i>
                        </button>
                        <button class="btn-action btn-delete" title="Reject" onclick="updateReservationStatusAdmin('${r.id}', 'Rejected')">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
    updateSidebarBadges();
}

function filterReservations() {
    const search = document.getElementById("reservationSearchInput").value.toLowerCase().trim();
    const statusFilter = document.getElementById("reservationStatusFilter").value.toLowerCase();
    const rows = document.querySelectorAll("#reservationsTableBody tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        const matchesSearch = search === "" || text.includes(search);
        const matchesStatus = statusFilter === "all" || text.includes(statusFilter);
        row.style.display = (matchesSearch && matchesStatus) ? "" : "none";
    });
}

function updateReservationStatusAdmin(id, status) {
    let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    const r = reservations.find(item => String(item.id) === String(id));
    if (!r) return;

    r.status = status;
    localStorage.setItem("reservations", JSON.stringify(reservations));
    logActivity("Admin", "Reservation", `Reservation ID ${id} (${r.medicine}) marked as ${status}.`);
    renderReservations();
    alert(`Reservation marked as ${status}!`);
}

function exportReservationsCSV() {
    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    if (reservations.length === 0) {
        alert("No reservations to export.");
        return;
    }

    let csv = "ID,Customer,Mobile,Medicine,Quantity,Price,Total,Pharmacy,PaymentMethod,PaymentStatus,UTR,Status,Date\n";
    reservations.forEach(r => {
        const total = r.totalAmount || ((Number(r.price) || 0) * (Number(r.quantity) || 1));
        csv += `"${r.id}","${r.customer}","${r.mobile}","${r.medicine}","${r.quantity}","${r.price}","${total}","${r.pharmacyName}","${r.paymentMethod}","${r.paymentStatus}","${r.transactionId || ''}","${r.status}","${r.reservationDate}"\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `medifinder_reservations_${Date.now()}.csv`;
    link.click();
}

// ===================================================
// 6. ORDER MANAGEMENT LOGIC
// ===================================================
function renderOrders() {
    const orders = JSON.parse(localStorage.getItem("adminOrders")) || [];
    const tableBody = document.getElementById("ordersTableBody");
    if (!tableBody) return;
    tableBody.innerHTML = "";

    orders.forEach(o => {
        let badgeClass = "badge-info";
        if (o.status === "Delivered") badgeClass = "badge-success";
        else if (o.status === "Cancelled") badgeClass = "badge-danger";
        else if (o.status === "Dispatched") badgeClass = "badge-purple";
        else if (o.status === "Out for Delivery") badgeClass = "badge-warning";

        tableBody.innerHTML += `
            <tr>
                <td><code>${o.id}</code></td>
                <td><strong>${o.customer}</strong></td>
                <td>${o.items}</td>
                <td><small>${o.address}</small></td>
                <td>🏥 ${o.store}</td>
                <td><span class="badge ${badgeClass}">${o.status}</span></td>
                <td>
                    <button class="btn-action btn-edit" title="Update Delivery Status" onclick="openOrderStatusModal('${o.id}')">
                        <i class="fa-solid fa-truck-ramp-box"></i>
                    </button>
                </td>
            </tr>
        `;
    });
}

function filterOrders() {
    const search = document.getElementById("orderSearchInput").value.toLowerCase().trim();
    const filter = document.getElementById("orderStatusFilter").value.toLowerCase();
    const rows = document.querySelectorAll("#ordersTableBody tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        const matchesSearch = search === "" || text.includes(search);
        const matchesFilter = filter === "all" || text.includes(filter);
        row.style.display = (matchesSearch && matchesFilter) ? "" : "none";
    });
}

function openOrderStatusModal(orderId) {
    const orders = JSON.parse(localStorage.getItem("adminOrders")) || [];
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    document.getElementById("statusOrderId").value = order.id;
    document.getElementById("statusOrderDisplayId").value = `${order.id} - ${order.customer} (${order.items})`;
    document.getElementById("statusOrderSelect").value = order.status;

    openModal("orderStatusModal");
}

function handleSaveOrderStatus(e) {
    e.preventDefault();
    const id = document.getElementById("statusOrderId").value;
    const newStatus = document.getElementById("statusOrderSelect").value;

    let orders = JSON.parse(localStorage.getItem("adminOrders")) || [];
    const o = orders.find(item => item.id === id);
    if (o) {
        o.status = newStatus;
        localStorage.setItem("adminOrders", JSON.stringify(orders));
        logActivity("Admin", "Orders", `Order ${id} stage changed to ${newStatus}.`);
        closeModal("orderStatusModal");
        renderOrders();
        alert(`Order ${id} status updated to: ${newStatus} ✅`);
    }
}

// ===================================================
// 7. PAYMENT MANAGEMENT LOGIC
// ===================================================
function renderPayments() {
    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    const tableBody = document.getElementById("paymentsTableBody");
    if (!tableBody) return;
    tableBody.innerHTML = "";

    let upiTotal = 0;
    let codTotal = 0;
    let verifiedCount = 0;

    reservations.forEach(r => {
        const total = r.totalAmount || ((Number(r.price) || 0) * (Number(r.quantity) || 1));
        const mode = r.paymentMethod?.includes("UPI") ? "UPI" : "COD";
        const status = r.paymentStatus || "Pending";

        if (mode === "UPI") upiTotal += total;
        else codTotal += total;
        if (status === "Paid") verifiedCount++;

        const statusBadge = status === "Paid"
            ? `<span class="badge badge-success">Verified Paid</span>`
            : status === "Refunded"
            ? `<span class="badge badge-purple">Refunded</span>`
            : `<span class="badge badge-warning">Pending</span>`;

        tableBody.innerHTML += `
            <tr>
                <td><code>${r.transactionId || "COD-CASH"}</code></td>
                <td><strong>${r.customer}</strong></td>
                <td>${r.pharmacyName || "Pharmacy"}</td>
                <td><strong>₹${total}</strong></td>
                <td><span class="badge ${mode === 'UPI' ? 'badge-info' : 'badge-gray'}">${mode}</span></td>
                <td>${statusBadge}</td>
                <td><small>${r.reservationDate || "Recent"}</small></td>
                <td>
                    <div class="table-actions">
                        ${status !== 'Paid' ? `
                            <button class="btn-action btn-success" title="Mark as Verified Paid" onclick="verifyPaymentAdmin('${r.id}')">
                                <i class="fa-solid fa-check-double"></i>
                            </button>` : ''}
                        ${status === 'Paid' ? `
                            <button class="btn-action btn-delete" title="Issue Refund" onclick="refundPaymentAdmin('${r.id}')">
                                <i class="fa-solid fa-rotate-left"></i>
                            </button>` : ''}
                    </div>
                </td>
            </tr>
        `;
    });

    document.getElementById("payStatUpiTotal").textContent = "₹" + upiTotal.toLocaleString("en-IN");
    document.getElementById("payStatCodTotal").textContent = "₹" + codTotal.toLocaleString("en-IN");
    document.getElementById("payStatVerifiedCount").textContent = verifiedCount;
}

function filterPayments() {
    const search = document.getElementById("paymentSearchInput").value.toLowerCase().trim();
    const mode = document.getElementById("paymentModeFilter").value.toLowerCase();
    const status = document.getElementById("paymentStatusFilter").value.toLowerCase();
    const rows = document.querySelectorAll("#paymentsTableBody tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        const matchesSearch = search === "" || text.includes(search);
        const matchesMode = mode === "all" || text.includes(mode);
        const matchesStatus = status === "all" || text.includes(status);
        row.style.display = (matchesSearch && matchesMode && matchesStatus) ? "" : "none";
    });
}

function verifyPaymentAdmin(id) {
    let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    const r = reservations.find(item => String(item.id) === String(id));
    if (!r) return;

    r.paymentStatus = "Paid";
    localStorage.setItem("reservations", JSON.stringify(reservations));
    logActivity("Admin", "Payment", `Verified payment for reservation ID ${id} (${r.customer}).`);
    renderPayments();
    alert("Payment verified as Paid! ✅");
}

function refundPaymentAdmin(id) {
    if (!confirm("Are you sure you want to mark this transaction as Refunded?")) return;
    let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    const r = reservations.find(item => String(item.id) === String(id));
    if (!r) return;

    r.paymentStatus = "Refunded";
    localStorage.setItem("reservations", JSON.stringify(reservations));
    logActivity("Admin", "Payment", `Marked refund for transaction ID ${r.transactionId || id}.`);
    renderPayments();
    alert("Transaction marked as Refunded! 🔄");
}

// ===================================================
// 8. REPORTS & ANALYTICS LOGIC
// ===================================================
function renderReports() {
    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    const medicines = JSON.parse(localStorage.getItem("medicines")) || [];

    // 1. Top Selling Medicines
    const medCounts = {};
    reservations.forEach(r => {
        const name = r.medicine || "Medicine";
        const qty = Number(r.quantity) || 1;
        const total = r.totalAmount || ((Number(r.price) || 0) * qty);

        if (!medCounts[name]) medCounts[name] = { name: name, orders: 0, qty: 0, revenue: 0 };
        medCounts[name].orders++;
        medCounts[name].qty += qty;
        medCounts[name].revenue += total;
    });

    const topMeds = Object.values(medCounts).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
    const topMedTable = document.getElementById("topSellingMedicinesTable");
    if (topMedTable) {
        topMedTable.innerHTML = "";
        topMeds.forEach(m => {
            topMedTable.innerHTML += `
                <tr>
                    <td><strong>${m.name}</strong></td>
                    <td>${m.orders}</td>
                    <td>${m.qty} Units</td>
                    <td><strong>₹${m.revenue.toLocaleString("en-IN")}</strong></td>
                </tr>
            `;
        });
        if (topMeds.length === 0) topMedTable.innerHTML = `<tr><td colspan="4" class="empty-state">No sales data yet.</td></tr>`;
    }

    // 2. Top Performing Pharmacies
    const storeCounts = {};
    reservations.forEach(r => {
        const store = r.pharmacyName || "Apollo Pharmacy";
        const total = r.totalAmount || ((Number(r.price) || 0) * (Number(r.quantity) || 1));
        if (!storeCounts[store]) storeCounts[store] = { store: store, orders: 0, revenue: 0 };
        storeCounts[store].orders++;
        storeCounts[store].revenue += total;
    });

    const topStores = Object.values(storeCounts).sort((a, b) => b.revenue - a.revenue);
    const topStoresTable = document.getElementById("topPharmaciesTable");
    if (topStoresTable) {
        topStoresTable.innerHTML = "";
        topStores.forEach(s => {
            topStoresTable.innerHTML += `
                <tr>
                    <td><strong>🏥 ${s.store}</strong></td>
                    <td>${s.orders} Orders</td>
                    <td><strong>₹${s.revenue.toLocaleString("en-IN")}</strong></td>
                </tr>
            `;
        });
        if (topStores.length === 0) topStoresTable.innerHTML = `<tr><td colspan="3" class="empty-state">No store activity yet.</td></tr>`;
    }

    // 3. Critical Stock & Expiry Table
    const critTable = document.getElementById("criticalStockTable");
    if (critTable) {
        critTable.innerHTML = "";
        const critical = medicines.filter(m => Number(m.stock) <= 10);
        critical.forEach(m => {
            const risk = Number(m.stock) === 0
                ? `<span class="badge badge-danger">Out of Stock</span>`
                : `<span class="badge badge-warning">Low Stock (${m.stock})</span>`;

            critTable.innerHTML += `
                <tr>
                    <td><strong>${m.name}</strong></td>
                    <td>${m.pharmacyName || "Pharmacy"}</td>
                    <td>${m.stock} Units</td>
                    <td>${m.expiry || "N/A"}</td>
                    <td>${risk}</td>
                </tr>
            `;
        });
        if (critical.length === 0) critTable.innerHTML = `<tr><td colspan="5" class="empty-state">All medicines are healthy in stock.</td></tr>`;
    }
}

// ===================================================
// 9. COMPLAINTS & SUPPORT LOGIC
// ===================================================
function renderComplaints() {
    const complaints = JSON.parse(localStorage.getItem("adminComplaints")) || [];
    const tableBody = document.getElementById("complaintsTableBody");
    if (!tableBody) return;
    tableBody.innerHTML = "";

    complaints.forEach(t => {
        const priorityBadge = t.priority === "High"
            ? `<span class="badge badge-danger">High</span>`
            : t.priority === "Medium"
            ? `<span class="badge badge-warning">Medium</span>`
            : `<span class="badge badge-gray">Low</span>`;

        const statusBadge = t.status === "Resolved"
            ? `<span class="badge badge-success">Resolved</span>`
            : t.status === "In Progress"
            ? `<span class="badge badge-purple">In Progress</span>`
            : `<span class="badge badge-warning">Open</span>`;

        tableBody.innerHTML += `
            <tr>
                <td><code>${t.id}</code></td>
                <td><span class="badge badge-info">${t.userType}</span></td>
                <td><strong>${t.userName}</strong></td>
                <td>${t.subject}</td>
                <td>${priorityBadge}</td>
                <td>${statusBadge}</td>
                <td><small>${t.date}</small></td>
                <td>
                    <div class="table-actions">
                        ${t.status !== 'Resolved' ? `
                            <button class="btn-action btn-success" title="Mark Resolved" onclick="resolveTicket('${t.id}')">
                                <i class="fa-solid fa-check"></i>
                            </button>` : ''}
                    </div>
                </td>
            </tr>
        `;
    });
}

function filterComplaints() {
    const search = document.getElementById("complaintSearchInput").value.toLowerCase().trim();
    const status = document.getElementById("complaintStatusFilter").value.toLowerCase();
    const rows = document.querySelectorAll("#complaintsTableBody tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        const matchesSearch = search === "" || text.includes(search);
        const matchesStatus = status === "all" || text.includes(status);
        row.style.display = (matchesSearch && matchesStatus) ? "" : "none";
    });
}

function handleCreateTicket(e) {
    e.preventDefault();
    const userType = document.getElementById("newTicketUserType").value;
    const priority = document.getElementById("newTicketPriority").value;
    const userName = document.getElementById("newTicketUserName").value.trim();
    const subject = document.getElementById("newTicketSubject").value.trim();

    let complaints = JSON.parse(localStorage.getItem("adminComplaints")) || [];
    complaints.unshift({
        id: "TKT-" + Math.floor(100 + Math.random() * 900),
        userType: userType,
        userName: userName,
        subject: subject,
        priority: priority,
        status: "Open",
        date: new Date().toISOString().split("T")[0]
    });

    localStorage.setItem("adminComplaints", JSON.stringify(complaints));
    logActivity("Admin", "Support", `Created ticket for ${userName}: ${subject}`);
    closeModal("newTicketModal");
    e.target.reset();
    renderComplaints();
    alert("Support ticket registered successfully! 🎫");
}

function resolveTicket(id) {
    let complaints = JSON.parse(localStorage.getItem("adminComplaints")) || [];
    const t = complaints.find(item => item.id === id);
    if (!t) return;

    t.status = "Resolved";
    localStorage.setItem("adminComplaints", JSON.stringify(complaints));
    logActivity("Admin", "Support", `Resolved ticket ${id}.`);
    renderComplaints();
    alert(`Ticket ${id} marked as Resolved! ✅`);
}

// ===================================================
// 10. NOTIFICATIONS LOGIC
// ===================================================
function renderNotifications() {
    renderBroadcastLogs();
}

function renderBroadcastLogs() {
    const list = JSON.parse(localStorage.getItem("adminBroadcasts")) || [];
    const tableBody = document.getElementById("broadcastLogTableBody");
    if (!tableBody) return;
    tableBody.innerHTML = "";

    list.forEach(b => {
        tableBody.innerHTML += `
            <tr>
                <td><span class="badge badge-info">${b.audience}</span></td>
                <td><strong>${b.title}</strong><br><small style="color:var(--dark-muted);">${b.message}</small></td>
                <td><small>${b.date}</small></td>
                <td>
                    <button class="btn-action btn-delete" title="Delete" onclick="deleteBroadcast('${b.id}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
}

function handleSendBroadcast(e) {
    e.preventDefault();
    const audience = document.getElementById("broadcastAudience").value;
    const title = document.getElementById("broadcastTitle").value.trim();
    const message = document.getElementById("broadcastMessage").value.trim();
    const priority = document.getElementById("broadcastPriority").value;

    let list = JSON.parse(localStorage.getItem("adminBroadcasts")) || [];
    list.unshift({
        id: "BC-" + Date.now(),
        audience: audience,
        title: title,
        message: message,
        priority: priority,
        date: new Date().toISOString().split("T")[0]
    });

    localStorage.setItem("adminBroadcasts", JSON.stringify(list));
    logActivity("Admin", "Broadcast", `Sent broadcast '${title}' to ${audience}.`);
    e.target.reset();
    renderBroadcastLogs();
    alert("System broadcast transmitted successfully! 📢");
}

function deleteBroadcast(id) {
    let list = JSON.parse(localStorage.getItem("adminBroadcasts")) || [];
    list = list.filter(b => b.id !== id);
    localStorage.setItem("adminBroadcasts", JSON.stringify(list));
    renderBroadcastLogs();
}

// ===================================================
// 11. SECURITY & ACTIVITY LOGS LOGIC
// ===================================================
function renderActivityLogs() {
    const logs = JSON.parse(localStorage.getItem("adminActivityLogs")) || [];
    const tableBody = document.getElementById("activityLogsTableBody");
    if (!tableBody) return;
    tableBody.innerHTML = "";

    logs.forEach(l => {
        let typeBadge = "badge-gray";
        if (l.type === "Security") typeBadge = "badge-danger";
        else if (l.type === "Payment") typeBadge = "badge-success";
        else if (l.type === "Inventory") typeBadge = "badge-purple";
        else if (l.type === "User") typeBadge = "badge-info";

        tableBody.innerHTML += `
            <tr>
                <td><small>${l.timestamp}</small></td>
                <td><strong>${l.actor}</strong></td>
                <td><span class="badge ${typeBadge}">${l.type}</span></td>
                <td>${l.description}</td>
                <td><code>${l.ip}</code></td>
            </tr>
        `;
    });
}

function filterActivityLogs() {
    const search = document.getElementById("logSearchInput").value.toLowerCase().trim();
    const rows = document.querySelectorAll("#activityLogsTableBody tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = (search === "" || text.includes(search)) ? "" : "none";
    });
}

function clearActivityLogs() {
    if (!confirm("Are you sure you want to clear older activity logs?")) return;
    localStorage.setItem("adminActivityLogs", JSON.stringify([]));
    logActivity("Admin", "Security", "Activity logs cleared by administrator.");
    renderActivityLogs();
}

// ===================================================
// 12. SETTINGS LOGIC
// ===================================================
function renderSettings() {
    const settings = JSON.parse(localStorage.getItem("platformSettings")) || {
        appName: "MediFinder",
        defaultUpi: "medifinder@upi",
        commission: 2.5,
        helpline: "+91 98765 43210",
        supportEmail: "support@medifinder.in",
        maintenance: false,
        registration: true,
        upi: true
    };

    if (document.getElementById("settingAppName")) document.getElementById("settingAppName").value = settings.appName;
    if (document.getElementById("settingDefaultUpi")) document.getElementById("settingDefaultUpi").value = settings.defaultUpi;
    if (document.getElementById("settingCommission")) document.getElementById("settingCommission").value = settings.commission;
    if (document.getElementById("settingHelpline")) document.getElementById("settingHelpline").value = settings.helpline;
    if (document.getElementById("settingSupportEmail")) document.getElementById("settingSupportEmail").value = settings.supportEmail;

    if (document.getElementById("toggleMaintenance")) document.getElementById("toggleMaintenance").checked = settings.maintenance;
    if (document.getElementById("toggleRegistration")) document.getElementById("toggleRegistration").checked = settings.registration;
    if (document.getElementById("toggleUpiPayments")) document.getElementById("toggleUpiPayments").checked = settings.upi;
}

function handleSaveSettings(e) {
    e.preventDefault();
    const settings = {
        appName: document.getElementById("settingAppName").value.trim(),
        defaultUpi: document.getElementById("settingDefaultUpi").value.trim(),
        commission: Number(document.getElementById("settingCommission").value),
        helpline: document.getElementById("settingHelpline").value.trim(),
        supportEmail: document.getElementById("settingSupportEmail").value.trim(),
        maintenance: document.getElementById("toggleMaintenance").checked,
        registration: document.getElementById("toggleRegistration").checked,
        upi: document.getElementById("toggleUpiPayments").checked
    };

    localStorage.setItem("platformSettings", JSON.stringify(settings));
    localStorage.setItem("pharmacyUpiId", settings.defaultUpi); // Fallback sync
    logActivity("Admin", "Settings", "Updated global platform settings.");
    alert("Platform configuration saved successfully! ⚙️");
}

function toggleSystemControl(key) {
    let settings = JSON.parse(localStorage.getItem("platformSettings")) || {};
    if (key === "maintenance") settings.maintenance = document.getElementById("toggleMaintenance").checked;
    if (key === "registration") settings.registration = document.getElementById("toggleRegistration").checked;
    if (key === "upi") settings.upi = document.getElementById("toggleUpiPayments").checked;

    localStorage.setItem("platformSettings", JSON.stringify(settings));
    logActivity("Admin", "Settings", `Toggled control: ${key}`);
}

// ===================================================
// 13. ADMIN PROFILE LOGIC
// ===================================================
function renderProfile() {
    const profile = JSON.parse(localStorage.getItem("adminProfile")) || {
        name: "Super Administrator",
        email: "admin@gmail.com"
    };

    if (document.getElementById("adminProfileName")) document.getElementById("adminProfileName").value = profile.name;
    if (document.getElementById("adminProfileEmail")) document.getElementById("adminProfileEmail").value = profile.email;
    if (document.getElementById("topbarAdminName")) document.getElementById("topbarAdminName").textContent = profile.name;
    if (document.getElementById("miniAdminName")) document.getElementById("miniAdminName").textContent = profile.name;
    if (document.getElementById("miniAdminEmail")) document.getElementById("miniAdminEmail").textContent = profile.email;

    const initial = profile.name.charAt(0).toUpperCase();
    if (document.getElementById("topbarAvatar")) document.getElementById("topbarAvatar").textContent = initial;
    if (document.getElementById("miniAdminAvatar")) document.getElementById("miniAdminAvatar").textContent = initial;
}

function handleUpdateProfile(e) {
    e.preventDefault();
    const name = document.getElementById("adminProfileName").value.trim();
    const email = document.getElementById("adminProfileEmail").value.trim().toLowerCase();

    const profile = { name: name, email: email };
    localStorage.setItem("adminProfile", JSON.stringify(profile));
    logActivity("Admin", "Security", `Updated profile information to ${name} (${email}).`);
    renderProfile();
    alert("Admin Profile updated successfully! 👤");
}

function handleChangePassword(e) {
    e.preventDefault();
    const curr = document.getElementById("adminCurrentPass").value;
    const newPass = document.getElementById("adminNewPass").value;
    const confPass = document.getElementById("adminConfirmPass").value;

    if (curr !== "admin123" && curr !== (localStorage.getItem("adminCustomPassword") || "admin123")) {
        alert("Incorrect current password.");
        return;
    }

    if (newPass !== confPass) {
        alert("New passwords do not match!");
        return;
    }

    if (newPass.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }

    localStorage.setItem("adminCustomPassword", newPass);
    logActivity("Admin", "Security", "Admin password changed successfully.");
    e.target.reset();
    alert("Admin password changed successfully! 🔐");
}

function adminLogout() {
    if (confirm("Are you sure you want to sign out from the Admin Console?")) {
        logActivity("Admin", "Security", "Admin signed out.");
        localStorage.removeItem("adminLoggedIn");
        window.location.href = "login.html";
    }
}

// Modal Helpers
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add("show");
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove("show");
}

window.onclick = function (event) {
    if (event.target.classList.contains("admin-modal")) {
        event.target.classList.remove("show");
    }
};
