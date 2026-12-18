/**
 * ==============================================================
 * MediFinder Central API Client (Spring Boot & MySQL Integration)
 * Base URL: http://localhost:8080/api
 * Features:
 *   - Automatic live REST API connectivity
 *   - Offline fallback / localStorage sync
 *   - Full support for Auth, Medicines, Pharmacies, Reservations,
 *     Orders, Payments, Inventory, Support Complaints, and Admin
 * ==============================================================
 */

const MediFinderApi = (function () {
    const BASE_URL = "http://localhost:8080/api";
    const TIMEOUT_MS = 3500;

    let isBackendOnline = null;

    /**
     * Generic fetch wrapper with timeout
     */
    async function request(endpoint, options = {}) {
        const url = `${BASE_URL}${endpoint}`;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

        const config = {
            headers: {
                "Content-Type": "application/json",
                ...(options.headers || {})
            },
            signal: controller.signal,
            ...options
        };

        try {
            const response = await fetch(url, config);
            clearTimeout(timeoutId);
            isBackendOnline = true;

            const resData = await response.json().catch(() => null);
            if (!response.ok) {
                const errorMsg = resData?.message || response.statusText || "Request failed";
                throw new Error(errorMsg);
            }
            return resData ? (resData.data !== undefined ? resData.data : resData) : null;
        } catch (err) {
            clearTimeout(timeoutId);
            // If connection refused or timeout, mark backend offline
            if (err.name === "AbortError" || err.message.includes("Failed to fetch") || err.message.includes("NetworkError")) {
                isBackendOnline = false;
            }
            throw err;
        }
    }

    return {
        BASE_URL,
        isOnline: () => isBackendOnline,

        // ----------------------------------------------------------
        // 1. AUTHENTICATION & USERS
        // ----------------------------------------------------------
        auth: {
            async login(email, password, role) {
                try {
                    const data = await request("/auth/login", {
                        method: "POST",
                        body: JSON.stringify({ email, password, role })
                    });
                    if (data) {
                        localStorage.setItem("authToken", data.token || "");
                        localStorage.setItem("userRole", data.role || role);
                        localStorage.setItem("userName", data.name || "");
                        localStorage.setItem("userEmail", data.email || email);
                        localStorage.setItem("userMobile", data.mobile || "");
                        if (data.pharmacyName) localStorage.setItem("pharmacyName", data.pharmacyName);
                        if (data.pharmacyUpiId) localStorage.setItem("pharmacyUpiId", data.pharmacyUpiId);
                    }
                    return data;
                } catch (err) {
                    console.warn("[MediFinder API] Auth Login Fallback:", err.message);
                    throw err;
                }
            },

            async register(payload) {
                try {
                    const data = await request("/auth/register", {
                        method: "POST",
                        body: JSON.stringify(payload)
                    });
                    // Sync local customers
                    const customers = JSON.parse(localStorage.getItem("customers")) || [];
                    customers.push(payload);
                    localStorage.setItem("customers", JSON.stringify(customers));
                    return data;
                } catch (err) {
                    console.warn("[MediFinder API] Auth Register Fallback:", err.message);
                    throw err;
                }
            },

            async getCustomers() {
                try {
                    const data = await request("/auth/customers");
                    if (Array.isArray(data)) {
                        localStorage.setItem("customers", JSON.stringify(data));
                        return data;
                    }
                } catch (e) {
                    // Fallback to localStorage
                }
                return JSON.parse(localStorage.getItem("customers")) || [];
            },

            async updateCustomerStatus(id, status) {
                try {
                    return await request(`/auth/customers/${id}/status`, {
                        method: "PATCH",
                        body: JSON.stringify({ status })
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline customer status update:", e.message);
                }
            },

            async deleteCustomer(id) {
                try {
                    return await request(`/auth/customers/${id}`, { method: "DELETE" });
                } catch (e) {
                    console.warn("[MediFinder API] Offline customer delete:", e.message);
                }
            }
        },

        // ----------------------------------------------------------
        // 2. MEDICINES CATALOG
        // ----------------------------------------------------------
        medicines: {
            async getAll() {
                try {
                    const data = await request("/medicines");
                    if (Array.isArray(data) && data.length > 0) {
                        localStorage.setItem("medicines", JSON.stringify(data));
                        return data;
                    }
                } catch (e) {
                    // Fallback to localStorage
                }
                return JSON.parse(localStorage.getItem("medicines")) || [];
            },

            async search(query) {
                try {
                    const data = await request(`/medicines/search?q=${encodeURIComponent(query || "")}`);
                    if (Array.isArray(data)) return data;
                } catch (e) {
                    // Fallback search
                }
                const localMeds = JSON.parse(localStorage.getItem("medicines")) || [];
                if (!query) return localMeds;
                const q = query.toLowerCase();
                return localMeds.filter(m => m.name && m.name.toLowerCase().includes(q));
            },

            async getById(id) {
                try {
                    return await request(`/medicines/${id}`);
                } catch (e) {
                    const localMeds = JSON.parse(localStorage.getItem("medicines")) || [];
                    return localMeds.find(m => String(m.id) === String(id)) || null;
                }
            },

            async add(medicine) {
                try {
                    const saved = await request("/medicines", {
                        method: "POST",
                        body: JSON.stringify(medicine)
                    });
                    // Update localStorage
                    const meds = JSON.parse(localStorage.getItem("medicines")) || [];
                    meds.push(saved || medicine);
                    localStorage.setItem("medicines", JSON.stringify(meds));
                    return saved || medicine;
                } catch (e) {
                    console.warn("[MediFinder API] Offline medicine save fallback:", e.message);
                    const meds = JSON.parse(localStorage.getItem("medicines")) || [];
                    meds.push(medicine);
                    localStorage.setItem("medicines", JSON.stringify(meds));
                    return medicine;
                }
            },

            async update(id, medicine) {
                try {
                    const updated = await request(`/medicines/${id}`, {
                        method: "PUT",
                        body: JSON.stringify(medicine)
                    });
                    const meds = JSON.parse(localStorage.getItem("medicines")) || [];
                    const idx = meds.findIndex(m => String(m.id) === String(id));
                    if (idx !== -1) {
                        meds[idx] = updated || medicine;
                        localStorage.setItem("medicines", JSON.stringify(meds));
                    }
                    return updated || medicine;
                } catch (e) {
                    console.warn("[MediFinder API] Offline medicine update:", e.message);
                    const meds = JSON.parse(localStorage.getItem("medicines")) || [];
                    const idx = meds.findIndex(m => String(m.id) === String(id));
                    if (idx !== -1) {
                        meds[idx] = medicine;
                        localStorage.setItem("medicines", JSON.stringify(meds));
                    }
                    return medicine;
                }
            },

            async delete(id) {
                try {
                    await request(`/medicines/${id}`, { method: "DELETE" });
                } catch (e) {
                    console.warn("[MediFinder API] Offline medicine delete:", e.message);
                }
                const meds = JSON.parse(localStorage.getItem("medicines")) || [];
                const filtered = meds.filter(m => String(m.id) !== String(id));
                localStorage.setItem("medicines", JSON.stringify(filtered));
            }
        },

        // ----------------------------------------------------------
        // 3. PHARMACIES
        // ----------------------------------------------------------
        pharmacies: {
            async getAll() {
                try {
                    const data = await request("/pharmacies");
                    if (Array.isArray(data) && data.length > 0) {
                        localStorage.setItem("adminPharmacies", JSON.stringify(data));
                        return data;
                    }
                } catch (e) {
                    // Fallback
                }
                return JSON.parse(localStorage.getItem("adminPharmacies")) || [];
            },

            async save(pharmacy) {
                try {
                    return await request("/pharmacies", {
                        method: "POST",
                        body: JSON.stringify(pharmacy)
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline pharmacy save:", e.message);
                    return pharmacy;
                }
            },

            async updateStatus(id, status) {
                try {
                    return await request(`/pharmacies/${id}/status`, {
                        method: "PATCH",
                        body: JSON.stringify({ status })
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline pharmacy status update:", e.message);
                }
            }
        },

        // ----------------------------------------------------------
        // 4. RESERVATIONS
        // ----------------------------------------------------------
        reservations: {
            async getAll() {
                try {
                    const data = await request("/reservations");
                    if (Array.isArray(data)) {
                        localStorage.setItem("reservations", JSON.stringify(data));
                        return data;
                    }
                } catch (e) {
                    // Fallback
                }
                return JSON.parse(localStorage.getItem("reservations")) || [];
            },

            async getByCustomer(email) {
                try {
                    const data = await request(`/reservations/customer?email=${encodeURIComponent(email)}`);
                    if (Array.isArray(data)) return data;
                } catch (e) {
                    // Fallback
                }
                const all = JSON.parse(localStorage.getItem("reservations")) || [];
                return all.filter(r => (r.customerEmail || "").toLowerCase() === (email || "").toLowerCase());
            },

            async create(reservation) {
                try {
                    const saved = await request("/reservations", {
                        method: "POST",
                        body: JSON.stringify(reservation)
                    });
                    // Sync local reservations
                    const all = JSON.parse(localStorage.getItem("reservations")) || [];
                    all.unshift(saved || reservation);
                    localStorage.setItem("reservations", JSON.stringify(all));
                    return saved || reservation;
                } catch (e) {
                    console.warn("[MediFinder API] Offline reservation create:", e.message);
                    const all = JSON.parse(localStorage.getItem("reservations")) || [];
                    all.unshift(reservation);
                    localStorage.setItem("reservations", JSON.stringify(all));
                    return reservation;
                }
            },

            async updateStatus(id, status) {
                try {
                    return await request(`/reservations/${id}/status`, {
                        method: "PATCH",
                        body: JSON.stringify({ status })
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline reservation status update:", e.message);
                }
            },

            async updatePayment(id, paymentStatus, transactionId) {
                try {
                    return await request(`/reservations/${id}/payment`, {
                        method: "PATCH",
                        body: JSON.stringify({ paymentStatus, transactionId })
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline reservation payment update:", e.message);
                }
            }
        },

        // ----------------------------------------------------------
        // 5. ORDERS
        // ----------------------------------------------------------
        orders: {
            async getAll() {
                try {
                    const data = await request("/orders");
                    if (Array.isArray(data)) {
                        localStorage.setItem("adminOrders", JSON.stringify(data));
                        return data;
                    }
                } catch (e) {
                    // Fallback
                }
                return JSON.parse(localStorage.getItem("adminOrders")) || [];
            },

            async create(order) {
                try {
                    return await request("/orders", {
                        method: "POST",
                        body: JSON.stringify(order)
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline order create:", e.message);
                    return order;
                }
            },

            async updateStatus(id, status) {
                try {
                    return await request(`/orders/${id}/status`, {
                        method: "PATCH",
                        body: JSON.stringify({ status })
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline order status update:", e.message);
                }
            }
        },

        // ----------------------------------------------------------
        // 6. PAYMENTS
        // ----------------------------------------------------------
        payments: {
            async getAll() {
                try {
                    const data = await request("/payments");
                    if (Array.isArray(data)) return data;
                } catch (e) {
                    // Fallback
                }
                return JSON.parse(localStorage.getItem("payments")) || [];
            },

            async record(payment) {
                try {
                    return await request("/payments", {
                        method: "POST",
                        body: JSON.stringify(payment)
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline payment record:", e.message);
                    return payment;
                }
            }
        },

        // ----------------------------------------------------------
        // 7. INVENTORY LOGS (Sales & Purchases)
        // ----------------------------------------------------------
        inventory: {
            async getAll() {
                try {
                    return await request("/inventory");
                } catch (e) {
                    return JSON.parse(localStorage.getItem("sales")) || [];
                }
            },

            async logSale(data) {
                try {
                    return await request("/inventory/sale", {
                        method: "POST",
                        body: JSON.stringify(data)
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline sale log:", e.message);
                }
            },

            async logPurchase(data) {
                try {
                    return await request("/inventory/purchase", {
                        method: "POST",
                        body: JSON.stringify(data)
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline purchase log:", e.message);
                }
            }
        },

        // ----------------------------------------------------------
        // 8. ADMIN DASHBOARD & SYSTEM
        // ----------------------------------------------------------
        admin: {
            async getSummary() {
                try {
                    return await request("/admin/summary");
                } catch (e) {
                    return null;
                }
            },

            async getComplaints() {
                try {
                    const data = await request("/admin/complaints");
                    if (Array.isArray(data)) {
                        localStorage.setItem("adminComplaints", JSON.stringify(data));
                        return data;
                    }
                } catch (e) {
                    // Fallback
                }
                return JSON.parse(localStorage.getItem("adminComplaints")) || [];
            },

            async createComplaint(complaint) {
                try {
                    return await request("/admin/complaints", {
                        method: "POST",
                        body: JSON.stringify(complaint)
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline complaint create:", e.message);
                    return complaint;
                }
            },

            async updateComplaintStatus(id, status) {
                try {
                    return await request(`/admin/complaints/${id}/status`, {
                        method: "PATCH",
                        body: JSON.stringify({ status })
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline complaint status update:", e.message);
                }
            },

            async getBroadcasts() {
                try {
                    const data = await request("/admin/broadcasts");
                    if (Array.isArray(data)) {
                        localStorage.setItem("adminBroadcasts", JSON.stringify(data));
                        return data;
                    }
                } catch (e) {
                    // Fallback
                }
                return JSON.parse(localStorage.getItem("adminBroadcasts")) || [];
            },

            async createBroadcast(broadcast) {
                try {
                    return await request("/admin/broadcasts", {
                        method: "POST",
                        body: JSON.stringify(broadcast)
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline broadcast create:", e.message);
                    return broadcast;
                }
            },

            async getLogs() {
                try {
                    const data = await request("/admin/logs");
                    if (Array.isArray(data)) {
                        localStorage.setItem("adminActivityLogs", JSON.stringify(data));
                        return data;
                    }
                } catch (e) {
                    // Fallback
                }
                return JSON.parse(localStorage.getItem("adminActivityLogs")) || [];
            },

            async logActivity(email, action, details) {
                try {
                    return await request("/admin/logs", {
                        method: "POST",
                        body: JSON.stringify({ email, action, details })
                    });
                } catch (e) {
                    // Silent fallback
                }
            },

            async getSettings() {
                try {
                    const data = await request("/admin/settings");
                    if (Array.isArray(data)) {
                        localStorage.setItem("platformSettings", JSON.stringify(data));
                        return data;
                    }
                } catch (e) {
                    // Fallback
                }
                return JSON.parse(localStorage.getItem("platformSettings")) || [];
            },

            async saveSetting(key, value, description) {
                try {
                    return await request("/admin/settings", {
                        method: "POST",
                        body: JSON.stringify({ key, value, description })
                    });
                } catch (e) {
                    console.warn("[MediFinder API] Offline setting save:", e.message);
                }
            }
        }
    };
})();

// Attach globally
window.MediFinderApi = MediFinderApi;
console.log("⚡ MediFinder Central API Client initialized.");
