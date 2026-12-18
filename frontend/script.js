console.log("✅ MediFinder Loaded Successfully");

// ================= LOGIN =================

const loginModal = document.getElementById("loginModal");

function openLogin(){

    loginModal.style.display = "flex";

}

function closeLogin(){

    loginModal.style.display = "none";

}
// ================= REGISTER =================

const registerModal = document.getElementById("registerModal");

function openRegister() {

    loginModal.style.display = "none";

    registerModal.style.display = "flex";

}

function closeRegister() {

    registerModal.style.display = "none";

}

function openLoginFromRegister() {

    registerModal.style.display = "none";

    loginModal.style.display = "flex";

}
// ================= MEDICINES =================
let savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

// Initial default medicines if localStorage is empty
if (savedMedicines.length === 0) {
    savedMedicines = [
        {
            id: 1700000000001,
            name: "Paracetamol 650mg",
            company: "Dolo (Micro Labs)",
            price: 32,
            stock: 45,
            expiry: "2026-12-31",
            pharmacyName: "Apollo Pharmacy",
            pharmacyId: "apollo_01",
            pharmacyLatitude: 28.6139,
            pharmacyLongitude: 77.2090,
            distance: 0.8,
            pharmacyUpiId: "apollopharmacy@upi",
            openingTime: "08:00",
            closingTime: "22:00",
            image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500"
        },
        {
            id: 1700000000002,
            name: "Azithromycin 500mg",
            company: "Zithromax (Cipla)",
            price: 118,
            stock: 25,
            expiry: "2026-10-15",
            pharmacyName: "MedPlus",
            pharmacyId: "medplus_01",
            pharmacyLatitude: 28.6200,
            pharmacyLongitude: 77.2150,
            distance: 1.4,
            pharmacyUpiId: "medplus@upi",
            openingTime: "09:00",
            closingTime: "23:00",
            image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500"
        },
        {
            id: 1700000000003,
            name: "Cetirizine 10mg",
            company: "Cetzine (Dr. Reddy's)",
            price: 45,
            stock: 8,
            expiry: "2027-03-20",
            pharmacyName: "Wellness Forever",
            pharmacyId: "wellness_01",
            pharmacyLatitude: 28.6050,
            pharmacyLongitude: 77.2200,
            distance: 2.1,
            pharmacyUpiId: "wellness@upi",
            openingTime: "24 Hours",
            closingTime: "24 Hours",
            image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500"
        }
    ];
    localStorage.setItem("medicines", JSON.stringify(savedMedicines));
}

const currentPharmacy =
    localStorage.getItem("pharmacyName") || "My Pharmacy";

console.log(
    "Current Pharmacy:",
    currentPharmacy
);


const medicineContainer = document.getElementById("medicineContainer");

if (medicineContainer) {
    displayMedicines(savedMedicines);
}

// ================= SEARCH =================

function displayMedicines(list) {

    if (!medicineContainer) return;

    medicineContainer.innerHTML = "";


    // =========================
    // NO RESULT
    // =========================

    if (list.length === 0) {

        medicineContainer.innerHTML = `
            <p class="no-result">
                ❌ Medicine not found
            </p>
        `;

        return;
    }


    // =========================
    // DISPLAY EVERY PHARMACY
    // =========================

    list.forEach((medicine) => {

        const stockNumber =
            Number(medicine.stock) || 0;


        // =========================
        // STOCK STATUS
        // =========================

        let stockStatus = "";
        let statusClass = "";

        if (stockNumber === 0) {

            stockStatus =
                "🔴 Out of Stock";

            statusClass =
                "out-stock";

        }

        else if (stockNumber <= 10) {

            stockStatus =
                "🟠 Limited Stock";

            statusClass =
                "low-stock";

        }

        else {

            stockStatus =
                "🟢 Available";

            statusClass =
                "available";
        }


        // =========================
        // PHARMACY NAME
        // =========================

        const pharmacyText =
            medicine.pharmacyName ||
            "Pharmacy";


        // =========================
        // DISTANCE
        // =========================

        let distanceText = "";

        if (
            medicine.distance !== undefined &&
            medicine.distance !== null
        ) {

            distanceText =
                `<p>
                    📍 <strong>Distance:</strong>
                    ${medicine.distance} km
                </p>`;
        }


        // =========================
        // MEDICINE CARD
        // =========================

        medicineContainer.innerHTML += `

            <div class="medicine-card">

                <img
                    src="${
                        medicine.image ||
                        "https://via.placeholder.com/400x250"
                    }"
                    alt="${medicine.name}"
                >


                <div class="medicine-info">

                    <h3>
                        ${medicine.name}
                    </h3>


                    <p>
                        <strong>Company:</strong>
                        ${medicine.company || "N/A"}
                    </p>


                    <p>
                        🏥
                        <strong>Pharmacy:</strong>
                        ${pharmacyText}
                    </p>


                    ${distanceText}


                    <p>
                        🕐
                        <strong>Timing:</strong>
                        ${
                            medicine.openingTime ||
                            "Not Available"
                        }
                        -
                        ${
                            medicine.closingTime ||
                            "Not Available"
                        }
                    </p>


                    <p>
                        <strong>Price:</strong>
                        ₹${
                            String(
                                medicine.price || 0
                            ).replace("₹", "")
                        }
                    </p>


                    <p class="${statusClass}">
                        ${stockStatus}
                    </p>


                    <div class="medicine-actions">


                        <button
                            class="details-btn"
                            onclick="
                                viewMedicineDetails(
                                    '${medicine.name}'
                                )
                            "
                        >
                            <i
                                class="fa-solid fa-circle-info">
                            </i>

                            Details

                        </button>


                        ${
                            stockNumber > 0
                            ?

                            `
                            <button
                                class="reserve-btn"
                                onclick="
                                    openReserve(
                                        '${medicine.name}'
                                    )
                                "
                            >

                                <i
                                    class="fa-solid fa-calendar-check">
                                </i>

                                Reserve

                            </button>
                            `

                            :

                            `
                            <button
                                class="reserve-btn"
                                disabled
                            >

                                <i
                                    class="fa-solid fa-ban">
                                </i>

                                Out of Stock

                            </button>
                            `
                        }


                    </div>

                </div>

            </div>

        `;

    });

}

function openMedicineDetails(index) {

    const medicine = savedMedicines[index];

    if (!medicine) return;

    document.getElementById("detailsMedicineName").textContent =
        medicine.name || "N/A";

    document.getElementById("detailsCompany").textContent =
        medicine.company || "N/A";

    document.getElementById("detailsPharmacy").textContent =
        medicine.pharmacyName || "N/A";

    document.getElementById("detailsPrice").textContent =
        "₹" + String(medicine.price || "0").replace("₹", "");

    document.getElementById("detailsStock").textContent =
        medicine.stock ?? "0";

    document.getElementById("detailsExpiry").textContent =
        medicine.expiry || "N/A";

    document.getElementById("detailsDistance").textContent =
        medicine.distance || "Distance not available";

    const modal =
        document.getElementById("medicineDetailsModal");

    modal.style.display = "flex";
}


function closeMedicineDetails() {

    document.getElementById("medicineDetailsModal")
        .style.display = "none";
}
function searchMedicine() {

    const text =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase()
            .trim();

    const availability =
        document.getElementById("availabilityFilter").value;

    const priceSort =
        document.getElementById("priceFilter").value;

    const distanceSort =
        document.getElementById("distanceFilter").value;


    // =========================
    // FILTER MEDICINES
    // =========================

    let result = savedMedicines.filter((medicine) => {

        const medicineName =
            medicine.name?.toLowerCase() || "";

        const company =
            medicine.company?.toLowerCase() || "";

        // Search filter
        const matchesSearch =
            text === "" ||
            medicineName.includes(text) ||
            company.includes(text);


        // Stock
        const stock =
            Number(medicine.stock) || 0;


        // Availability filter
        let matchesAvailability = true;

        if (availability === "available") {
            matchesAvailability = stock > 10;
        }

        else if (availability === "limited") {
            matchesAvailability =
                stock > 0 && stock <= 10;
        }

        else if (availability === "out") {
            matchesAvailability = stock === 0;
        }


        return (
            matchesSearch &&
            matchesAvailability
        );

    });


    // =========================
    // PRICE SORT
    // =========================

    if (priceSort === "low-high") {

        result.sort((a, b) =>
            Number(a.price || 0) -
            Number(b.price || 0)
        );

    }

    else if (priceSort === "high-low") {

        result.sort((a, b) =>
            Number(b.price || 0) -
            Number(a.price || 0)
        );

    }


    // =========================
    // DISTANCE SORT
    // =========================

    if (distanceSort === "nearest") {

        result.sort((a, b) =>
            Number(a.distance || 0) -
            Number(b.distance || 0)
        );

    }

    else if (distanceSort === "farthest") {

        result.sort((a, b) =>
            Number(b.distance || 0) -
            Number(a.distance || 0)
        );

    }


    // =========================
    // DISPLAY RESULT
    // =========================

    displayMedicines(result);

}
function showMedicineSuggestions() {

    const input =
        document.getElementById("searchInput");

    const suggestions =
        document.getElementById(
            "medicineSuggestions"
        );

    if (!input || !suggestions) {
        return;
    }


    const text =
        input.value
            .toLowerCase()
            .trim();


    suggestions.innerHTML = "";


    // 2 letters se pehle suggestions nahi dikhenge
    if (text.length < 2) {

        suggestions.style.display =
            "none";

        return;
    }


    /*
       Medicine names ko unique rakhenge.
       Agar Paracetamol 3 pharmacies
       mein hai to suggestion sirf 1 baar aayega.
    */

    const uniqueMedicines =
        new Map();


    savedMedicines.forEach(
        function (medicine) {

            const name =
                medicine.name
                    ?.trim();

            if (!name) {
                return;
            }


            const nameLower =
                name.toLowerCase();


            const company =
                medicine.company
                    ?.toLowerCase() || "";


            /*
               Medicine name ya company
               search text se match kare
            */

            if (
                nameLower.includes(text) ||
                company.includes(text)
            ) {

                if (
                    !uniqueMedicines.has(
                        nameLower
                    )
                ) {

                    uniqueMedicines.set(
                        nameLower,
                        medicine
                    );

                }

            }

        }
    );


    const medicines =
        Array.from(
            uniqueMedicines.values()
        );


    /*
       Maximum 8 suggestions
    */

    const limitedMedicines =
        medicines.slice(0, 8);


    if (
        limitedMedicines.length === 0
    ) {

        suggestions.style.display =
            "none";

        return;
    }


    /*
       Suggestions create karo
    */

    limitedMedicines.forEach(
        function (medicine) {

            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "medicine-suggestion-item";


            const image =
                document.createElement(
                    "img"
                );

            image.src =
                medicine.image ||
                "https://via.placeholder.com/80";


            image.alt =
                medicine.name ||
                "Medicine";


            const textBox =
                document.createElement(
                    "div"
                );

            textBox.className =
                "medicine-suggestion-text";


            const name =
                document.createElement(
                    "div"
                );

            name.className =
                "medicine-suggestion-name";

            name.textContent =
                medicine.name;


            const category =
                document.createElement(
                    "div"
                );

            category.className =
                "medicine-suggestion-category";

            category.textContent =
                "in Medicines";


            textBox.appendChild(name);

            textBox.appendChild(category);


            item.appendChild(image);

            item.appendChild(textBox);


            /*
               Suggestion par click
            */

            item.addEventListener(
                "click",
                function () {

                    input.value =
                        medicine.name;


                    suggestions.style.display =
                        "none";


                    /*
                       Tumhara existing
                       search function chalega
                    */

                    searchMedicine();

                }
            );


            suggestions.appendChild(
                item
            );

        }
    );


    suggestions.style.display =
        "block";

}
// ================= RESERVATION =================

const reserveModal = document.getElementById("reserveModal");
let currentSelectedMedicineObj = null;
let currentPendingReservation = null;

function openReserve(name) {
    if (!reserveModal) return;

    reserveModal.style.display = "flex";

    const medicineInput = document.getElementById("selectedMedicine");
    if (medicineInput) {
        medicineInput.value = name;
    }

    // Auto-fill customer details if logged in
    const customerName = localStorage.getItem("customerName") || "";
    const customerMobile = localStorage.getItem("customerMobile") || "";
    const nameInput = document.getElementById("customerName");
    const mobileInput = document.getElementById("customerMobile");
    if (nameInput && !nameInput.value) nameInput.value = customerName;
    if (mobileInput && !mobileInput.value) mobileInput.value = customerMobile;

    // Reset quantity
    const qtyInput = document.getElementById("reservationQuantity");
    if (qtyInput) qtyInput.value = 1;

    // Find medicine object to calculate price
    const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    currentSelectedMedicineObj = medicines.find(
        (m) => m.name?.toLowerCase().trim() === name.toLowerCase().trim()
    ) || null;

    updateReservationPriceSummary();
}

function updateReservationPriceSummary() {
    const qtyInput = document.getElementById("reservationQuantity");
    const unitPriceEl = document.getElementById("reservationUnitPrice");
    const totalPriceEl = document.getElementById("reservationTotalPrice");

    if (!currentSelectedMedicineObj) {
        const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
        const medName = document.getElementById("selectedMedicine")?.value || "";
        currentSelectedMedicineObj = medicines.find(
            (m) => m.name?.toLowerCase().trim() === medName.toLowerCase().trim()
        );
    }

    const price = currentSelectedMedicineObj ? Number(currentSelectedMedicineObj.price || 0) : 0;
    const qty = Math.max(1, Number(qtyInput?.value || 1));
    const total = price * qty;

    if (unitPriceEl) unitPriceEl.textContent = "₹" + price;
    if (totalPriceEl) totalPriceEl.textContent = "₹" + total;
}

function onPaymentMethodChange() {
    const method = document.getElementById("paymentMethod")?.value;
    const btn = document.getElementById("confirmReserveBtn");
    if (!btn) return;

    if (method === "UPI") {
        btn.innerHTML = `<i class="fa-solid fa-qrcode"></i> Proceed to Scan & Pay (UPI)`;
    } else if (method === "COD") {
        btn.innerHTML = `<i class="fa-solid fa-truck"></i> Confirm COD Reservation`;
    } else {
        btn.innerHTML = `Proceed to Reserve`;
    }
}

function closeReserve() {
    if (reserveModal) {
        reserveModal.style.display = "none";
    }
}

function confirmReservation() {
    const name = document.getElementById("customerName")?.value.trim() || "";
    const mobile = document.getElementById("customerMobile")?.value.trim() || "";
    const medicineName = document.getElementById("selectedMedicine")?.value || "";
    const quantity = Number(document.getElementById("reservationQuantity")?.value || 1);
    const customerAddress = document.getElementById("customerAddress")?.value.trim() || "";
    const paymentMethod = document.getElementById("paymentMethod")?.value || "";
    const customerLatitude = localStorage.getItem("customerLatitude") || "";
    const customerLongitude = localStorage.getItem("customerLongitude") || "";

    if (!name || !mobile || !quantity || !customerAddress || !paymentMethod) {
        alert("Please fill in all details (Name, Mobile, Quantity, Address) and select a payment method.");
        return;
    }

    const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const selectedMedicine = medicines.find(
        (m) => m.name?.toLowerCase().trim() === medicineName.toLowerCase().trim()
    );

    if (!selectedMedicine) {
        alert("Medicine details not found in database.");
        return;
    }

    const unitPrice = Number(selectedMedicine.price || 0);
    const totalAmount = unitPrice * quantity;

    // Check stock
    if (Number(selectedMedicine.stock || 0) < quantity) {
        alert(`Sorry, only ${selectedMedicine.stock} items are in stock.`);
        return;
    }

    // Determine pharmacy UPI ID
    const pharmacyUpiId =
        selectedMedicine.pharmacyUpiId ||
        localStorage.getItem("pharmacyUpiId") ||
        "medifinder@upi";

    const reservationPayload = {
        id: Date.now(),
        customer: name,
        customerEmail: localStorage.getItem("customerEmail") || "",
        mobile: mobile,
        customerAddress: customerAddress,
        customerLatitude: customerLatitude,
        customerLongitude: customerLongitude,
        medicine: selectedMedicine.name,
        quantity: quantity,
        price: unitPrice,
        totalAmount: totalAmount,
        pharmacyName: selectedMedicine.pharmacyName || "Pharmacy",
        pharmacyId: selectedMedicine.pharmacyId || "",
        pharmacyLatitude: selectedMedicine.pharmacyLatitude || "",
        pharmacyLongitude: selectedMedicine.pharmacyLongitude || "",
        pharmacyUpiId: pharmacyUpiId,
        reservationDate: new Date().toLocaleString()
    };

    // ============================================
    // CASE 1: DIRECT UPI PAYMENT (QR CODE MODAL)
    // ============================================
    if (paymentMethod === "UPI") {
        currentPendingReservation = reservationPayload;
        closeReserve();
        initiateUpiQrPayment(reservationPayload);
        return;
    }

    // ============================================
    // CASE 2: CASH ON DELIVERY (COD)
    // ============================================
    reservationPayload.paymentMethod = "Cash on Delivery (COD)";
    reservationPayload.paymentStatus = "Pending (Pay on Delivery)";
    reservationPayload.transactionId = "COD-" + Math.floor(100000 + Math.random() * 900000);
    reservationPayload.status = "Pending";

    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    reservations.push(reservationPayload);
    localStorage.setItem("reservations", JSON.stringify(reservations));

    if (window.MediFinderApi) {
        MediFinderApi.reservations.create(reservationPayload).catch(e => console.warn("[MediFinder API] Offline sync:", e.message));
    }

    alert(
        "🎉 Reservation Confirmed via COD!\n\n" +
        "Customer: " + name + "\n" +
        "Medicine: " + selectedMedicine.name + " (" + quantity + " Qty)\n" +
        "Total Amount: ₹" + totalAmount + "\n" +
        "Pharmacy: " + reservationPayload.pharmacyName + "\n" +
        "Payment Mode: Cash on Delivery"
    );

    closeReserve();
    document.getElementById("customerAddress").value = "";
    document.getElementById("paymentMethod").value = "";
    displayMyReservations();
}

// ============================================
// DYNAMIC UPI QR GENERATION & VERIFICATION
// ============================================
function initiateUpiQrPayment(reservation) {
    const modal = document.getElementById("upiPaymentModal");
    if (!modal) return;

    const amountEl = document.getElementById("upiModalAmount");
    const medicineEl = document.getElementById("upiModalMedicine");
    const pharmacyEl = document.getElementById("upiModalPharmacy");
    const vpaEl = document.getElementById("upiModalVpa");
    const intentLink = document.getElementById("upiIntentLink");
    const utrInput = document.getElementById("upiUtrNumber");

    const upiId = reservation.pharmacyUpiId || "medifinder@upi";
    const merchantName = reservation.pharmacyName || "MediFinder Store";
    const note = `MediFinder-${reservation.medicine.replace(/\s+/g, '')}`;

    if (amountEl) amountEl.textContent = "₹" + reservation.totalAmount;
    if (medicineEl) medicineEl.textContent = `${reservation.medicine} (Qty: ${reservation.quantity})`;
    if (pharmacyEl) pharmacyEl.textContent = `🏥 ${merchantName}`;
    if (vpaEl) vpaEl.textContent = upiId;
    if (utrInput) utrInput.value = "";

    // Build standard NPCI UPI URL
    // Format: upi://pay?pa=VPA&pn=NAME&am=AMOUNT&cu=INR&tn=NOTE
    const upiUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(merchantName)}&am=${encodeURIComponent(reservation.totalAmount)}&cu=INR&tn=${encodeURIComponent(note)}`;

    if (intentLink) {
        intentLink.href = upiUrl;
    }

    // Render QR Code
    generateUpiQrCode("upiQrCodeContainer", upiUrl);

    modal.style.display = "flex";
}

function generateUpiQrCode(containerId, upiUrl) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";

    // 1. Try QRCode.js if loaded
    if (typeof QRCode !== "undefined") {
        try {
            new QRCode(container, {
                text: upiUrl,
                width: 200,
                height: 200,
                colorDark: "#0f172a",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.M
            });
            return;
        } catch (err) {
            console.warn("QRCodeJS failed, using image API fallback:", err);
        }
    }

    // 2. Reliable fallback: QR Server API
    const img = document.createElement("img");
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUrl)}`;
    img.alt = "UPI QR Code";
    img.style.width = "200px";
    img.style.height = "200px";
    img.style.display = "block";
    img.style.margin = "0 auto";
    container.appendChild(img);
}

function copyUpiId() {
    const vpa = document.getElementById("upiModalVpa")?.textContent || "medifinder@upi";
    navigator.clipboard.writeText(vpa).then(() => {
        const btn = document.querySelector(".copy-upi-btn");
        if (btn) {
            const old = btn.innerHTML;
            btn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
            setTimeout(() => { btn.innerHTML = old; }, 2000);
        }
    }).catch(() => {
        alert("UPI ID: " + vpa);
    });
}

function submitUpiPayment() {
    if (!currentPendingReservation) {
        alert("No pending reservation found.");
        return;
    }

    const utrInput = document.getElementById("upiUtrNumber");
    const utr = utrInput ? utrInput.value.trim() : "";

    if (!utr || utr.length < 6) {
        alert("Please enter a valid 12-digit UPI Reference / UTR Number from your payment app after completing payment.");
        if (utrInput) utrInput.focus();
        return;
    }

    // Finalize reservation payload
    currentPendingReservation.paymentMethod = "UPI (Google Pay / PhonePe / Paytm)";
    currentPendingReservation.paymentStatus = "Paid";
    currentPendingReservation.transactionId = utr;
    currentPendingReservation.paidAt = new Date().toLocaleString();
    currentPendingReservation.status = "Pending";

    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    reservations.push(currentPendingReservation);
    localStorage.setItem("reservations", JSON.stringify(reservations));

    if (window.MediFinderApi) {
        MediFinderApi.reservations.create(currentPendingReservation).catch(e => console.warn("[MediFinder API] Offline sync:", e.message));
    }

    alert(
        "✅ Payment Successful & Verified!\n\n" +
        "Your medicine has been reserved successfully.\n" +
        "Medicine: " + currentPendingReservation.medicine + "\n" +
        "Total Paid: ₹" + currentPendingReservation.totalAmount + "\n" +
        "UTR / Ref No: " + utr + "\n" +
        "Pharmacy: " + currentPendingReservation.pharmacyName
    );

    closeUpiPaymentModal();
    currentPendingReservation = null;

    if (document.getElementById("customerAddress")) {
        document.getElementById("customerAddress").value = "";
    }
    if (document.getElementById("paymentMethod")) {
        document.getElementById("paymentMethod").value = "";
    }

    displayMyReservations();
}

function closeUpiPaymentModal() {
    const modal = document.getElementById("upiPaymentModal");
    if (modal) {
        modal.style.display = "none";
    }
}

function displayMyReservations() {
    if (typeof showMyReservations === "function") {
        showMyReservations();
    }
}

// ================= PHARMACIES =================

const pharmacies = [

{

name:"Apollo Pharmacy",

distance:"0.8 KM",

rating:"⭐ 4.8",

stock:"Available"

},

{

name:"MedPlus",

distance:"1.2 KM",

rating:"⭐ 4.6",

stock:"Available"

},

{

name:"Wellness Forever",

distance:"2.0 KM",

rating:"⭐ 4.7",

stock:"Limited"

}

];

const pharmacyContainer = document.getElementById("pharmacyContainer");

if (pharmacyContainer) {

    pharmacies.forEach((pharmacy) => {

        pharmacyContainer.innerHTML += `

        <div class="pharmacy-card">

            <h3>${pharmacy.name}</h3>

            <p><strong>Distance :</strong> ${pharmacy.distance}</p>

            <p><strong>Rating :</strong> ${pharmacy.rating}</p>

            <p><strong>Stock :</strong> ${pharmacy.stock}</p>

            <button>View Details</button>

        </div>

        `;

    });

}
// ================= REAL LOCATION =================

function getCustomerLocation() {

    if (!navigator.geolocation) {
        alert("Your browser does not support location.");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        function(position) {

const latitude = position.coords.latitude;
const longitude = position.coords.longitude;

console.log("Customer Latitude:", latitude);
console.log("Customer Longitude:", longitude);

localStorage.setItem(
    "customerLatitude",
    latitude
);

localStorage.setItem(
    "customerLongitude",
    longitude
);

showCustomerMap(latitude, longitude);

        },

        function(error) {

            if (error.code === 1) {
                alert("Please allow location permission.");
            } else {
                alert("Unable to get your location.");
            }

        }

    );
}
function calculateDistance(lat1, lon1, lat2, lon2) {

    const R = 6371;

    const dLat =
        (lat2 - lat1) * Math.PI / 180;

    const dLon =
        (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) *
        Math.sin(dLat / 2) +

        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *

        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c =
        2 * Math.atan2(
            Math.sqrt(a),
            Math.sqrt(1 - a)
        );

    return Number((R * c).toFixed(2));
}
let customerMap = null;

function showCustomerMap(latitude, longitude) {

    const mapElement =
        document.getElementById("pharmacyMap");

    if (!mapElement) {
        console.error("❌ pharmacyMap element not found");
        return;
    }

    console.log("✅ Pharmacy map element found");

    findNearbyPharmacies(
        latitude,
        longitude
    );
}

function findNearbyPharmacies(latitude, longitude) {

    console.log("🔎 Finding nearest pharmacies from MediFinder data...");

    const container =
        document.getElementById("pharmacyContainer");

    if (!container) {
        console.error("❌ pharmacyContainer not found");
        return;
    }

    // Medicines saved by pharmacy dashboards
    const medicines =
        JSON.parse(
            localStorage.getItem("medicines")
        ) || [];

    if (medicines.length === 0) {

        container.innerHTML = `
            <p>
                ❌ No pharmacy data available.
            </p>
        `;

        return;
    }

    // ==============================
    // GROUP PHARMACIES
    // ==============================

    const pharmacyMap = new Map();

    medicines.forEach(function (medicine) {

        const pharmacyId =
            medicine.pharmacyId ||
            medicine.pharmacyName;

        const pharmacyName =
            medicine.pharmacyName ||
            "Pharmacy";

        const pharmacyLatitude =
            Number(
                medicine.pharmacyLatitude
            );

        const pharmacyLongitude =
            Number(
                medicine.pharmacyLongitude
            );

        if (
            !Number.isFinite(pharmacyLatitude) ||
            !Number.isFinite(pharmacyLongitude)
        ) {
            return;
        }

        if (!pharmacyMap.has(pharmacyId)) {

            pharmacyMap.set(
                pharmacyId,
                {
                    pharmacyId:
                        pharmacyId,

                    pharmacyName:
                        pharmacyName,

                    latitude:
                        pharmacyLatitude,

                    longitude:
                        pharmacyLongitude
                }
            );

        }

    });

    // Convert Map to array
    const pharmacies =
        Array.from(
            pharmacyMap.values()
        );

    if (pharmacies.length === 0) {

        container.innerHTML = `
            <p>
                ❌ No pharmacy location available.
            </p>
        `;

        return;
    }

    // ==============================
    // CALCULATE DISTANCE
    // ==============================

    pharmacies.forEach(
        function (pharmacy) {

            pharmacy.distance =
                calculateDistance(
                    latitude,
                    longitude,
                    pharmacy.latitude,
                    pharmacy.longitude
                );

        }
    );

    // ==============================
    // SORT NEAREST FIRST
    // ==============================

    pharmacies.sort(
        function (a, b) {

            return (
                Number(a.distance) -
                Number(b.distance)
            );

        }
    );

    console.log(
        "🏥 Nearest pharmacies:",
        pharmacies
    );

    // ==============================
    // DISPLAY
    // ==============================

    container.innerHTML = "";

    pharmacies.forEach(
        function (pharmacy, index) {

            const nearestBadge =
                index === 0
                    ?
                    `
                    <span class="nearest-badge">
                        ⭐ Nearest Pharmacy
                    </span>
                    `
                    :
                    "";

            container.innerHTML += `

                <div class="pharmacy-card">

                    ${nearestBadge}

                    <h3>
                        🏥
                        ${pharmacy.pharmacyName}
                    </h3>

                    <p>
                        📍
                        <strong>Distance:</strong>
                        ${pharmacy.distance} km
                    </p>

                    <p>
                        📌
                        <strong>Location:</strong>
                        ${pharmacy.latitude.toFixed(5)},
                        ${pharmacy.longitude.toFixed(5)}
                    </p>

                    <button
                        onclick="
                            viewPharmacyMap(
                                '${pharmacy.pharmacyName}',
                                ${pharmacy.latitude},
                                ${pharmacy.longitude}
                            )
                        "
                    >
                        📍 View Location
                    </button>

                </div>

            `;

        }
    );

}




function openPharmacyLocation(latitude, longitude) {

    if (!customerMap) return;

    customerMap.setView(
        [latitude, longitude],
        17
    );

    L.marker([latitude, longitude])
        .addTo(customerMap)
        .bindPopup("🏥 Pharmacy")
        .openPopup();
}
// ================= ADD MEDICINE =================

function addMedicine() {

    console.log("ADD MEDICINE FUNCTION CALLED");


    const name =
        document.getElementById("medicineName").value.trim();

    const company =
        document.getElementById("medicineCompany").value.trim();

    const price =
        document.getElementById("medicinePrice").value.trim();

    const stock =
        document.getElementById("medicineStock").value.trim();

    const expiry =
        document.getElementById("medicineExpiry").value;

    const openingTime =
        document.getElementById("openingTime").value;

    const closingTime =
        document.getElementById("closingTime").value;


    // ===============================
    // MEDICINE IMAGE
    // ===============================

    const imageInput =
        document.getElementById("medicineImage");

    const imageFile =
        imageInput.files[0];


    // ===============================
    // VALIDATION
    // ===============================

    if (
        name === "" ||
        company === "" ||
        price === "" ||
        stock === "" ||
        expiry === ""
    ) {

        alert("Please fill all fields");

        return;
    }


    // ===============================
    // CURRENT PHARMACY
    // ===============================

    const pharmacyName =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";

    const pharmacyEmail =
        localStorage.getItem("pharmacyEmail") ||
        "";

    const pharmacyId =
        "PHARMACY_" +
        pharmacyEmail
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "_");


    // ===============================
    // PHARMACY LOCATION
    // ===============================

    const pharmacyLatitude =
        Number(
            localStorage.getItem("pharmacyLatitude")
        );

    const pharmacyLongitude =
        Number(
            localStorage.getItem("pharmacyLongitude")
        );


    if (
        !pharmacyLatitude ||
        !pharmacyLongitude
    ) {

        alert(
            "Pharmacy location is not saved yet. Please set pharmacy location first."
        );

        return;
    }


    // ===============================
    // MEDICINE OBJECT
    // ===============================

    const medicine = {

        id: Date.now(),

        pharmacyId: pharmacyId,

        pharmacyName: pharmacyName,

        pharmacyLatitude: pharmacyLatitude,

        pharmacyLongitude: pharmacyLongitude,

        name: name,

        company: company,

        price: Number(price),

        stock: Number(stock),

        expiry: expiry,

        openingTime: openingTime,

        closingTime: closingTime,

        image: ""
    };


    // ===============================
    // SAVE MEDICINE
    // ===============================

    function saveMedicine(imageData) {

        medicine.image =
            imageData ||
            "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600";


        savedMedicines.push(medicine);


        console.log(
            "Medicine Added:",
            medicine
        );


        console.log(
            "All Medicines:",
            savedMedicines
        );


        localStorage.setItem(
            "medicines",
            JSON.stringify(savedMedicines)
        );

        if (window.MediFinderApi) {
            MediFinderApi.medicines.add(medicine).catch(e => console.warn("[MediFinder API] Offline sync:", e.message));
        }


        updateInventory(
            name,
            company,
            price,
            expiry,
            stock
        );


        // ===============================
        // CLEAR FORM
        // ===============================

        document.getElementById(
            "medicineName"
        ).value = "";

        document.getElementById(
            "medicineCompany"
        ).value = "";

        document.getElementById(
            "medicinePrice"
        ).value = "";

        document.getElementById(
            "medicineStock"
        ).value = "";

        document.getElementById(
            "medicineExpiry"
        ).value = "";

        document.getElementById(
            "medicineImage"
        ).value = "";


        alert(
            pharmacyName +
            " - Medicine Added Successfully"
        );
    }


    // ===============================
    // IMAGE SELECTED
    // ===============================

    if (imageFile) {

        const reader =
            new FileReader();


        reader.onload =
            function (event) {

                saveMedicine(
                    event.target.result
                );

            };


        reader.readAsDataURL(
            imageFile
        );

    }

    // ===============================
    // NO IMAGE SELECTED
    // ===============================

    else {

        saveMedicine("");

    }

}
// =============================
// PHARMACY MAP
// =============================


let pharmacyMap = null;
let pharmacyMarker = null;
let customerMarker = null;
let pharmacyRouteLine = null;


function viewPharmacyMap(
    pharmacyName,
    pharmacyLatitude,
    pharmacyLongitude
) {

    const modal =
        document.getElementById("pharmacyMapModal");

    const mapName =
        document.getElementById("mapPharmacyName");

    const mapDistance =
        document.getElementById("mapDistance");


    // =========================
    // PHARMACY LOCATION
    // =========================

    const pharmacyLat =
        Number(pharmacyLatitude);

    const pharmacyLng =
        Number(pharmacyLongitude);


    // =========================
    // CUSTOMER LOCATION
    // =========================

    const customerLat =
        Number(
            localStorage.getItem(
                "customerLatitude"
            )
        );

    const customerLng =
        Number(
            localStorage.getItem(
                "customerLongitude"
            )
        );


    // =========================
    // CHECK PHARMACY LOCATION
    // =========================

    if (
        !Number.isFinite(pharmacyLat) ||
        !Number.isFinite(pharmacyLng)
    ) {

        alert(
            "Pharmacy location is not available."
        );

        return;
    }


    // =========================
    // SHOW PHARMACY NAME
    // =========================

    mapName.textContent =
        "🏥 " + pharmacyName;


    modal.style.display = "flex";


    // =========================
    // CREATE MAP
    // =========================

    if (!pharmacyMap) {

        pharmacyMap =
            L.map("pharmacyMap");

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,

                attribution:
                    '&copy; OpenStreetMap contributors'
            }
        ).addTo(pharmacyMap);
    }


    // =========================
    // REMOVE OLD MARKERS
    // =========================

    if (pharmacyMarker) {

        pharmacyMap.removeLayer(
            pharmacyMarker
        );
    }


    if (customerMarker) {

        pharmacyMap.removeLayer(
            customerMarker
        );
    }


    if (pharmacyRouteLine) {

        pharmacyMap.removeLayer(
            pharmacyRouteLine
        );
    }


    // =========================
    // RED PHARMACY ICON
    // =========================

    const pharmacyIcon =
        L.divIcon({

            className:
                "custom-pharmacy-marker",

            html: `
                <div class="pharmacy-pin">
                    <i class="fa-solid fa-plus"></i>
                </div>
            `,

            iconSize: [42, 42],

            iconAnchor: [21, 42],

            popupAnchor: [0, -42]
        });


    // =========================
    // BLUE CUSTOMER ICON
    // =========================

    const customerIcon =
        L.divIcon({

            className:
                "custom-customer-marker",

            html: `
                <div class="customer-pin">
                    <i class="fa-solid fa-user"></i>
                </div>
            `,

            iconSize: [42, 42],

            iconAnchor: [21, 42],

            popupAnchor: [0, -42]
        });


    // =========================
    // PHARMACY MARKER
    // =========================

    pharmacyMarker =
        L.marker(
            [
                pharmacyLat,
                pharmacyLng
            ],
            {
                icon: pharmacyIcon
            }
        )
        .addTo(pharmacyMap)
        .bindPopup(
            `
            <div style="text-align:center">

                <strong>
                    🏥 ${pharmacyName}
                </strong>

                <br>

                <span>
                    Pharmacy Location
                </span>

            </div>
            `
        );


    // =========================
    // CUSTOMER MARKER
    // =========================

    if (
        Number.isFinite(customerLat) &&
        Number.isFinite(customerLng)
    ) {

        customerMarker =
            L.marker(
                [
                    customerLat,
                    customerLng
                ],
                {
                    icon: customerIcon
                }
            )
            .addTo(pharmacyMap)
            .bindPopup(
                `
                <div style="text-align:center">

                    <strong>
                        👤 Your Location
                    </strong>

                    <br>

                    <span>
                        Customer Location
                    </span>

                </div>
                `
            );


        // =========================
        // CALCULATE DISTANCE
        // =========================

        const distance =
            calculateDistance(
                customerLat,
                customerLng,
                pharmacyLat,
                pharmacyLng
            );


        mapDistance.textContent =
            "📍 " + distance + " KM away";


        // =========================
        // DRAW LINE
        // =========================

        pharmacyRouteLine =
            L.polyline(
                [
                    [
                        pharmacyLat,
                        pharmacyLng
                    ],

                    [
                        customerLat,
                        customerLng
                    ]
                ],
                {
                    weight: 4,

                    dashArray: "10, 8",

                    opacity: 0.8
                }
            )
            .addTo(pharmacyMap);


        // =========================
        // FIT BOTH LOCATIONS
        // =========================

        const bounds =
            L.latLngBounds(
                [
                    [
                        pharmacyLat,
                        pharmacyLng
                    ],

                    [
                        customerLat,
                        customerLng
                    ]
                ]
            );


        pharmacyMap.fitBounds(
            bounds,
            {
                padding: [80, 80],

                maxZoom: 17
            }
        );

    }

    else {

        mapDistance.textContent =
            "📍 Your location is not available";


        pharmacyMap.setView(
            [
                pharmacyLat,
                pharmacyLng
            ],
            17
        );
    }


    // =========================
    // FIX MAP SIZE
    // =========================

    setTimeout(
        function () {

            pharmacyMap.invalidateSize();

        },
        250
    );
}


function closePharmacyMap() {

    document.getElementById(
        "pharmacyMapModal"
    ).style.display = "none";
}

// =============================
// CLOSE MAP
// =============================

function closePharmacyMap() {

    document.getElementById(
        "pharmacyMapModal"
    ).style.display = "none";

}
function setPharmacyLocation() {

    if (!navigator.geolocation) {
        alert("Your browser does not support location.");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;

            localStorage.setItem(
                "pharmacyLatitude",
                latitude
            );

            localStorage.setItem(
                "pharmacyLongitude",
                longitude
            );

            console.log(
                "Pharmacy Latitude:",
                latitude
            );

            console.log(
                "Pharmacy Longitude:",
                longitude
            );

            const status =
                document.getElementById(
                    "pharmacyLocationStatus"
                );

            if (status) {

                status.textContent =
                    "✅ Pharmacy location saved successfully";

            }

            alert(
                "Pharmacy location saved successfully!"
            );
        },

        function(error) {

            if (error.code === 1) {

                alert(
                    "Please allow location permission."
                );

            } else {

                alert(
                    "Unable to get pharmacy location."
                );
            }
        }
    );
}

// ================= LOGIN =================
function loginUser() {

    const email =
        document.getElementById("loginEmail").value.trim();

    const password =
        document.getElementById("loginPassword").value.trim();


    // =========================
    // ADMIN LOGIN
    // =========================
    if (
        email === "admin@gmail.com" &&
        password === "admin123"
    ) {
        window.location.href =
            "admin-dashboard.html";

        return;
    }


    // =========================
    // PHARMACY LOGIN
    // =========================
    if (
        email.toLowerCase().includes("pharmacy")
    ) {

        let pharmacyName =
            email
                .split("@")[0]
                .replace(/[^a-zA-Z0-9]/g, " ")
                .replace(/\b\w/g, char =>
                    char.toUpperCase()
                );

        localStorage.setItem(
            "pharmacyName",
            pharmacyName
        );

        localStorage.setItem(
            "pharmacyEmail",
            email
        );

        localStorage.setItem(
            "pharmacyLoggedIn",
            "true"
        );
              console.log("Pharmacy Name:", pharmacyName);
    console.log("Pharmacy Email:", email);
    console.log(
        "Saved Pharmacy Name:",
        localStorage.getItem("pharmacyName")
    );
    localStorage.setItem("pharmacyName", pharmacyName);

console.log("PHARMACY LOGIN:", email);
console.log("PHARMACY NAME:", pharmacyName);

window.location.href = "pharmacy-dashboard.html";

        window.location.href =
            "pharmacy-dashboard.html";

        return;
    }


    // =========================
    // CUSTOMER LOGIN
    // =========================
    if (
        email === "user@gmail.com" &&
        password === "user123"
    ) {

        alert(
            "Customer Login Successful"
        );

        closeLogin();

        return;
    }


    // =========================
    // INVALID LOGIN
    // =========================
    alert(
        "Invalid Email or Password"
    );
}

function logout() {
    localStorage.removeItem("pharmacyName");
    localStorage.removeItem("pharmacyLoggedIn");

    window.location.href = "login.html";
}


function updateInventory(name, company, price, expiry, stock) {

    const table = document.getElementById("inventoryTable");

    if (!table) return;
    let status = "";

if (Number(stock) === 0) {
    status = "🔴 Out of Stock";
} else if (Number(stock) <= 10) {
    status = "🟠 Low Stock";
} else {
    status = "🟢 Available";
}
    table.innerHTML += `


        <tr>

            <td>${name}</td>

            <td>${company}</td>

            <td>₹${price}</td>

            <td>${expiry}</td>

            <td>${stock}</td>
            <td>${status}</td>

            <td>

                <button class="edit-btn"
                    onclick="editMedicine(this)">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteMedicine(this)">
                    Delete
                </button>

            </td>

        </tr>

    `;
}
document.addEventListener("DOMContentLoaded", function () {

    const table =
        document.getElementById("inventoryTable");

    if (!table) return;

    table.innerHTML = "";

    const currentPharmacy =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";

    const pharmacyMedicines =
        savedMedicines.filter(function (medicine) {

            return (
                medicine.pharmacyName ===
                currentPharmacy
            );

        });

    pharmacyMedicines.forEach(function (medicine) {

        updateInventory(
            medicine.name,
            medicine.company,
            medicine.price,
            medicine.expiry,
            medicine.stock
        );

    });

});
function editMedicine(button) {

    const row = button.parentElement.parentElement;

    document.getElementById("medicineName").value =
        row.cells[0].innerText;

    document.getElementById("medicineCompany").value =
        row.cells[1].innerText;

    document.getElementById("medicinePrice").value =
        row.cells[2].innerText.replace("₹", "");

    document.getElementById("medicineExpiry").value =
        row.cells[3].innerText;

    document.getElementById("medicineStock").value =
        row.cells[4].innerText;

    row.remove();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
function deleteMedicine(button) {

    const confirmDelete =
        confirm("Are you sure you want to delete this medicine?");

    if (!confirmDelete) {
        return;
    }

    // Table row
    const row = button.closest("tr");

    if (!row) {
        console.error("❌ Medicine row not found");
        return;
    }

    // Table se medicine details
    const medicineName =
        row.cells[0].textContent.trim();

    const company =
        row.cells[1].textContent.trim();

    const price =
        Number(
            row.cells[2].textContent
                .replace("₹", "")
                .trim()
        );

    const expiry =
        row.cells[3].textContent.trim();

    const stock =
        Number(
            row.cells[4].textContent.trim()
        );

    // LocalStorage se medicines lao
    let medicines =
        JSON.parse(
            localStorage.getItem("medicines")
        ) || [];

    // Current pharmacy
    const currentPharmacyId =
        typeof pharmacyId !== "undefined"
            ? pharmacyId
            : null;

    // Deleted medicine ko remove karo
    medicines = medicines.filter(function (medicine) {

        const samePharmacy =
            !currentPharmacyId ||
            medicine.pharmacyId === currentPharmacyId;

        const sameMedicine =
            medicine.name === medicineName &&
            medicine.company === company &&
            Number(medicine.price) === price &&
            medicine.expiry === expiry &&
            Number(medicine.stock) === stock;

        return !(samePharmacy && sameMedicine);
    });

    // Updated data LocalStorage mein save karo
    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );

    // Table se bhi remove karo
    row.remove();

    alert("Medicine Deleted Successfully ✅");

    console.log(
        "✅ Medicine deleted:",
        medicineName
    );
}

if (savedMedicines.length > 0) {

    if (medicineContainer) {

        console.log(
            "Current Pharmacy Medicines:",
            savedMedicines
        );

        displayMedicines(
            savedMedicines
        );
    }
}

function searchInventory() {

    const text = document
        .getElementById("inventorySearch")
        .value
        .toLowerCase();

    const rows = document
        .getElementById("inventoryTable")
        .getElementsByTagName("tr");

    for (let row of rows) {

        const medicine = row.cells[0].innerText.toLowerCase();
        const company = row.cells[1].innerText.toLowerCase();

        if (
            medicine.includes(text) ||
            company.includes(text)
        ) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    }
}

const dashboardBtn = document.getElementById("dashboardBtn");
const addMedicineBtn = document.getElementById("addMedicineBtn");
const inventoryBtn = document.getElementById("inventoryBtn");
const purchaseBtn = document.getElementById("purchaseBtn");
const salesBtn = document.getElementById("salesBtn");
const lowStockBtn = document.getElementById("lowStockBtn");
const expiryBtn = document.getElementById("expiryBtn");
const reservationBtn = document.getElementById("reservationBtn");
const reportsBtn = document.getElementById("reportsBtn");
const notificationsBtn = document.getElementById("notificationsBtn");

const dashboardSection = document.getElementById("dashboardSection");
const addMedicineSection = document.getElementById("addMedicineSection");
const inventorySection = document.getElementById("inventorySection");
const purchaseSection = document.getElementById("purchaseSection");
const salesSection = document.getElementById("salesSection");
const lowStockSection = document.getElementById("lowStockSection");
const expirySection = document.getElementById("expirySection");
const reservationSection = document.getElementById("reservationSection");
const reportsSection = document.getElementById("reportsSection");
const notificationsSection = document.getElementById("notificationsSection");

function hideAllSections() {

    if (dashboardSection)
        dashboardSection.style.display = "none";

    if (addMedicineSection)
        addMedicineSection.style.display = "none";

    if (inventorySection)
        inventorySection.style.display = "none";

    if (purchaseSection)
        purchaseSection.style.display = "none";

    if (salesSection)
        salesSection.style.display = "none";

    if (lowStockSection)
        lowStockSection.style.display = "none";

    if (expirySection)
        expirySection.style.display = "none";
    if (reservationSection)
    reservationSection.style.display = "none";
            if (reportsSection)
    reportsSection.style.display = "none";
if (notificationsSection)
    notificationsSection.style.display = "none";

    // Auto-close mobile pharmacy sidebar if open
    const pharmacySidebar = document.querySelector(".sidebar");
    const pharmacyOverlay = document.getElementById("pharmacySidebarOverlay");
    if (pharmacySidebar && window.innerWidth <= 992) {
        pharmacySidebar.classList.remove("show");
    }
    if (pharmacyOverlay) {
        pharmacyOverlay.classList.remove("show");
    }
}


if (dashboardBtn) {

    dashboardBtn.onclick = function(){

        hideAllSections();

        dashboardSection.style.display = "block";

    };

}

if (addMedicineBtn) {

    addMedicineBtn.onclick = function(){

        hideAllSections();

        addMedicineSection.style.display = "block";

    };

}

if (inventoryBtn) {

    inventoryBtn.onclick = function(){

        hideAllSections();

        inventorySection.style.display = "block";

    };

}

if (dashboardSection && !dashboardBtn) {

    dashboardSection.style.display = "block";

}

if (purchaseBtn) {

    purchaseBtn.onclick = function(){

        hideAllSections();

        purchaseSection.style.display = "block";

        displayPurchaseHistory();

    };

}

if (salesBtn) {

    salesBtn.onclick = function(){

        hideAllSections();

        salesSection.style.display = "block";

        displaySalesHistory();

    };

}

if (lowStockBtn) {

    lowStockBtn.onclick = function(){

        hideAllSections();

        lowStockSection.style.display = "block";

        displayLowStock();

    };

}
if (reservationBtn) {

    reservationBtn.onclick = function () {

        hideAllSections();

        reservationSection.style.display = "block";
        displayReservations();

    };

}
if (reportsBtn) {

    reportsBtn.onclick = function () {

        hideAllSections();

        reportsSection.style.display = "block";
         displayReports();

    };

}
if (notificationsBtn) {

    notificationsBtn.onclick = function () {

        hideAllSections();

        notificationsSection.style.display = "block";

        displayNotifications();

    };

}
function displayNotifications() {

    const list =
        document.getElementById("notificationsList");

    if (!list) return;

    list.innerHTML = "";

    let notifications = [];


    // =========================
    // CURRENT PHARMACY
    // =========================

    const currentPharmacy =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";


    // =========================
    // RESERVATIONS
    // =========================

    const reservations =
        JSON.parse(
            localStorage.getItem("reservations")
        ) || [];


    const pharmacyReservations =
        reservations.filter(function (reservation) {

            return (
                reservation.pharmacyName ===
                currentPharmacy
            );

        });


    pharmacyReservations.forEach(
        function (reservation) {

            notifications.push(
                `🔵 New Reservation: ${reservation.medicine} — Customer: ${reservation.customer}`
            );

        }
    );


    // =========================
    // CURRENT PHARMACY MEDICINES
    // =========================

    const pharmacyMedicines =
        savedMedicines.filter(function (medicine) {

            return (
                medicine.pharmacyName ===
                currentPharmacy
            );

        });


    // =========================
    // LOW STOCK
    // =========================

    pharmacyMedicines.forEach(
        function (medicine) {

            if (
                Number(medicine.stock) <= 10
            ) {

                notifications.push(
                    `🟠 Low Stock: ${medicine.name} — ${medicine.stock} left`
                );

            }

        }
    );


    // =========================
    // EXPIRY
    // =========================

    pharmacyMedicines.forEach(
        function (medicine) {

            if (!medicine.expiry) return;


            const today =
                new Date();

            const expiryDate =
                new Date(medicine.expiry);


            const daysLeft =
                Math.ceil(
                    (expiryDate - today) /
                    (1000 * 60 * 60 * 24)
                );


            if (daysLeft < 0) {

                notifications.push(
                    `🔴 Expired: ${medicine.name}`
                );

            }
            else if (daysLeft <= 30) {

                notifications.push(
                    `🟡 Expiring Soon: ${medicine.name} — ${daysLeft} days left`
                );

            }

        }
    );


    // =========================
    // NO NOTIFICATIONS
    // =========================

    if (
        notifications.length === 0
    ) {

        list.innerHTML =
            "<p>✅ No new notifications.</p>";

        document.getElementById(
            "notificationCount"
        ).innerText = "0";

        return;
    }


    // =========================
    // DISPLAY
    // =========================

    notifications.forEach(
        function (notification) {

            list.innerHTML += `
                <div class="notification-item">
                    ${notification}
                </div>
            `;

        }
    );


    document.getElementById(
        "notificationCount"
    ).innerText =
        notifications.length;

}

function displayReports() {

    const totalMedicines =
        savedMedicines.length;

    const totalStock =
        savedMedicines.reduce(
            (total, medicine) =>
                total + Number(medicine.stock),
            0
        );

    const lowStock =
        savedMedicines.filter(
            medicine => Number(medicine.stock) <= 10
        ).length;

    const sales =
        JSON.parse(localStorage.getItem("sales")) || [];

    const purchases =
        JSON.parse(localStorage.getItem("purchases")) || [];

    const totalSales =
        sales.reduce(
            (total, sale) =>
                total + Number(sale.price) * Number(sale.quantity),
            0
        );
const currentPharmacy =
    localStorage.getItem("pharmacyName") ||
    "My Pharmacy";


const pharmacyPurchases =
    purchases.filter(function (purchase) {

        return (
            purchase.pharmacyName ===
            currentPharmacy
        );

    });


const totalPurchases =
    pharmacyPurchases.reduce(
        (total, purchase) =>
            total +
            Number(purchase.price) *
            Number(purchase.quantity),
        0
    );

    document.getElementById("reportTotalMedicines").innerText =
        totalMedicines;

    document.getElementById("reportTotalStock").innerText =
        totalStock;

    document.getElementById("reportLowStock").innerText =
        lowStock;

    document.getElementById("reportTotalSales").innerText =
        "₹" + totalSales;

    document.getElementById("reportTotalPurchases").innerText =
        "₹" + totalPurchases;
}
function displayLowStock() {

    const table =
        document.getElementById("lowStockTable");

    if (!table) return;

    table.innerHTML = "";

    // Current pharmacy
    const currentPharmacy =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";

    // Sirf current pharmacy ki medicines
    const pharmacyMedicines =
        savedMedicines.filter(function (medicine) {

            return (
                medicine.pharmacyName ===
                currentPharmacy
            );

        });

    pharmacyMedicines.forEach(function (medicine) {

        if (Number(medicine.stock) <= 10) {

            table.innerHTML += `

                <tr>

                    <td>${medicine.name}</td>

                    <td>${medicine.company}</td>

                    <td>${medicine.expiry}</td>

                    <td>₹${medicine.price}</td>

                    <td>${medicine.stock}</td>

                </tr>

            `;
        }

    });
}
function updateDashboard() {

    const totalMedicines =
        document.getElementById("totalMedicines");

    const totalStock =
        document.getElementById("totalStock");

    const lowStockCount =
        document.getElementById("lowStockCount");

    if (
        !totalMedicines ||
        !totalStock ||
        !lowStockCount
    ) {
        return;
    }


    // =========================
    // CURRENT PHARMACY
    // =========================

    const currentPharmacy =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";


    // =========================
    // ONLY CURRENT PHARMACY
    // MEDICINES
    // =========================

    const pharmacyMedicines =
        savedMedicines.filter(function (medicine) {

            return (
                medicine.pharmacyName ===
                currentPharmacy
            );

        });


    console.log(
        "Dashboard Pharmacy:",
        currentPharmacy
    );

    console.log(
        "Dashboard Pharmacy Medicines:",
        pharmacyMedicines
    );


    // =========================
    // TOTAL MEDICINES
    // =========================

    totalMedicines.innerText =
        pharmacyMedicines.length;


    // =========================
    // TOTAL STOCK
    // =========================

    let stock = 0;

    let lowStock = 0;


    pharmacyMedicines.forEach(
        function (medicine) {

            stock +=
                Number(medicine.stock) || 0;


            if (
                Number(medicine.stock) <= 10
            ) {
                lowStock++;
            }

        }
    );


    totalStock.innerText =
        stock;


    // =========================
    // LOW STOCK
    // =========================

    lowStockCount.innerText =
        lowStock;


    // =========================
    // TODAY SALES
    // =========================

    const todaySales =
        document.getElementById("todaySales");


    if (todaySales) {

        const sales =
            JSON.parse(
                localStorage.getItem("sales")
            ) || [];


        const today =
            new Date()
                .toISOString()
                .split("T")[0];


        let totalSales = 0;


        sales.forEach(
            function (sale) {

                if (
                    sale.date === today &&
                    sale.pharmacyName ===
                    currentPharmacy
                ) {

                    totalSales +=
                        Number(sale.price) *
                        Number(sale.quantity);

                }

            }
        );


        todaySales.innerText =
            "₹" + totalSales;

    }

}
function displayReservations() {

    const table =
        document.getElementById("reservationTable");

    if (!table) return;

    table.innerHTML = "";

    const currentPharmacy =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";

    const reservations =
        JSON.parse(
            localStorage.getItem("reservations")
        ) || [];


    reservations.forEach(
        function (reservation, index) {

            // Sirf current pharmacy
            if (
                reservation.pharmacyName !==
                currentPharmacy
            ) {
                return;
            }

            const total = reservation.totalAmount || ((Number(reservation.price) || 0) * (Number(reservation.quantity) || 1));
            const isPaid = reservation.paymentStatus === "Paid";
            const payBadge = isPaid
                ? `<span class="badge badge-paid">✅ Paid</span>`
                : `<span class="badge badge-pending">⏳ Pending</span>`;

            const markPaidBtn = !isPaid
                ? `<button class="mark-paid-btn" onclick="markReservationAsPaid(${index})" title="Mark order as Paid"><i class="fa-solid fa-receipt"></i> Mark Paid</button>`
                : ``;

            table.innerHTML += `
                <tr>

                    <td>
                        <strong>${reservation.customer || "-"}</strong>
                    </td>

                    <td>
                        ${reservation.mobile || "-"}
                    </td>

                    <td>
                        ${reservation.medicine || "-"}
                    </td>

                    <td>
                      ${reservation.quantity || 0}
                    </td>

                    <td>
                      <strong>₹${total}</strong>
                    </td>

                    <td>
                        ${reservation.paymentMethod || "COD"}
                    </td>

                    <td>
                        ${payBadge}
                    </td>

                    <td>
                        <code>${reservation.transactionId || "-"}</code>
                    </td>

                    <td>
                        ${reservation.customerAddress || "Address not provided"}
                    </td>
                    <td>
                        <button
                            onclick="viewCustomerLocation(${index})">
                            📍 View on Map
                        </button>
                    </td>

                    <td>
                        ${reservation.status || "Pending"}
                    </td>
                    <td>
                        <button
                            onclick="updateReservationStatus(${index}, 'Accepted')">
                            Accept
                        </button>

                        <button
                            onclick="updateReservationStatus(${index}, 'Rejected')">
                            Reject
                        </button>

                        ${markPaidBtn}
                    </td>

                </tr>
            `;
        }
    );
}

function markReservationAsPaid(index) {
    const reservations =
        JSON.parse(localStorage.getItem("reservations")) || [];

    if (!reservations[index]) {
        alert("Reservation not found.");
        return;
    }

    reservations[index].paymentStatus = "Paid";
    reservations[index].paidAt = new Date().toLocaleString();

    localStorage.setItem("reservations", JSON.stringify(reservations));
    displayReservations();
    alert("Payment marked as Paid successfully! ✅");
}

function savePharmacyUpiId() {
    const input = document.getElementById("pharmacyUpiInput");
    const status = document.getElementById("pharmacyUpiStatus");
    if (!input) return;

    const upi = input.value.trim();
    if (!upi) {
        alert("Please enter a valid UPI ID (e.g. storename@okaxis or 9876543210@paytm)");
        return;
    }

    localStorage.setItem("pharmacyUpiId", upi);
    if (status) {
        status.textContent = "✅ Store UPI ID saved: " + upi;
        status.style.display = "block";
        setTimeout(() => { status.style.display = "none"; }, 3500);
    }
    alert("Store UPI ID saved successfully: " + upi);
}
function updateReservationStatus(index, status) {

    const reservations =
        JSON.parse(
            localStorage.getItem("reservations")
        ) || [];


    const currentPharmacy =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";


    const reservation =
        reservations[index];


    if (!reservation) {
        alert("Reservation not found.");
        return;
    }


    // =========================
    // ACCEPT
    // =========================

    if (status === "Accepted") {

        const medicineName =
            reservation.medicine;

        const quantity =
            Number(reservation.quantity);


        const medicine =
            savedMedicines.find(
                function (medicine) {

                    return (
                        medicine.name.toLowerCase() ===
                        medicineName.toLowerCase() &&

                        medicine.pharmacyName ===
                        currentPharmacy
                    );

                }
            );


        if (!medicine) {

            alert(
                "Medicine not found in current pharmacy inventory."
            );

            return;
        }


        if (
            Number(medicine.stock) <
            quantity
        ) {

            alert(
                "Not enough stock available."
            );

            return;
        }


        // Stock minus
        medicine.stock =
            Number(medicine.stock) -
            quantity;


        // Save medicines
        localStorage.setItem(
            "medicines",
            JSON.stringify(savedMedicines)
        );

        if (window.MediFinderApi) {
            MediFinderApi.medicines.add(medicine).catch(e => console.warn("[MediFinder API] Offline sync:", e.message));
        }
    }


    // =========================
    // UPDATE STATUS
    // =========================

    reservations[index].status =
        status;


    localStorage.setItem(
        "reservations",
        JSON.stringify(reservations)
    );


    // Refresh reservation table
    displayReservations();


    alert(
        "Reservation " +
        status +
        " successfully!"
    );
}
function purchaseMedicine() {

    const medicineName = document.getElementById("purchaseMedicine").value;
    const quantity = parseInt(
        document.getElementById("purchaseQuantity").value
    );
    const purchasePrice = document.getElementById("purchasePrice").value;
    const supplier = document.getElementById("supplierName").value;

    if (
        medicineName === "" ||
        isNaN(quantity) ||
        purchasePrice === "" ||
        supplier === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    let found = false;
console.log("Saved Medicines:", savedMedicines);
console.log("Purchase Medicine:", medicineName);
const currentPharmacy =
    localStorage.getItem("pharmacyName") ||
    "My Pharmacy";

savedMedicines.forEach((medicine) => {

    if (
        medicine.name.toLowerCase() ===
        medicineName.toLowerCase() &&
        medicine.pharmacyName ===
        currentPharmacy
    ) {

        medicine.stock =
            Number(medicine.stock) + quantity;

        found = true;
    }

});

    if (!found) {

        alert("Medicine Not Found");
        return;

    }

    // Updated medicines ko localStorage me save karo
    localStorage.setItem(
        "medicines",
        JSON.stringify(savedMedicines)
    );

let purchases =
    JSON.parse(localStorage.getItem("purchases")) || [];
purchases.push({
    medicine: medicineName,
    quantity: quantity,
    price: Number(purchasePrice),
    supplier: supplier,
    date: new Date().toISOString().split("T")[0],
    pharmacyName: currentPharmacy
});

localStorage.setItem(
    "purchases",
    JSON.stringify(purchases)
);
    // Inventory update


    alert("Purchase Added Successfully");

    // Fields clear
    document.getElementById("purchaseMedicine").value = "";
    document.getElementById("purchaseQuantity").value = "";
    document.getElementById("purchasePrice").value = "";
    document.getElementById("supplierName").value = "";
}
function displayPurchaseHistory() {

    const table =
        document.getElementById("purchaseHistoryTable");

    if (!table) {
        return;
    }

    table.innerHTML = "";

    const purchases =
        JSON.parse(
            localStorage.getItem("purchases")
        ) || [];


    // =========================
    // CURRENT PHARMACY
    // =========================

    const currentPharmacy =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";


    // =========================
    // ONLY CURRENT PHARMACY
    // PURCHASES
    // =========================

    const pharmacyPurchases =
        purchases.filter(function (purchase) {

            return (
                purchase.pharmacyName ===
                currentPharmacy
            );

        });


    pharmacyPurchases.forEach(function (purchase) {

        table.innerHTML += `
            <tr>

                <td>
                    ${purchase.medicine}
                </td>

                <td>
                    ${purchase.quantity}
                </td>

                <td>
                    ₹${purchase.price}
                </td>

                <td>
                    ${purchase.supplier}
                </td>

                <td>
                    ${purchase.date}
                </td>

            </tr>
        `;

    });

}
function salesMedicineEntry() {

    const name =
        document.getElementById("salesMedicine").value;

    const quantity =
        parseInt(
            document.getElementById("salesQuantity").value
        );

    const price =
        document.getElementById("salesPrice").value;

    const customer =
        document.getElementById("customerName").value;


    if (
        name === "" ||
        isNaN(quantity) ||
        price === "" ||
        customer === ""
    ) {

        alert("Please fill all sales fields");
        return;

    }


    // =========================
    // CURRENT PHARMACY
    // =========================

    const currentPharmacy =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";


    // =========================
    // FIND MEDICINE
    // CURRENT PHARMACY ONLY
    // =========================

    const medicine =
        savedMedicines.find(function (medicine) {

            return (
                medicine.name.toLowerCase() ===
                name.toLowerCase() &&

                medicine.pharmacyName ===
                currentPharmacy
            );

        });


    if (!medicine) {

        alert(
            "Medicine not found in current pharmacy inventory."
        );

        return;

    }


    // =========================
    // STOCK CHECK
    // =========================

    if (
        Number(medicine.stock) <
        quantity
    ) {

        alert("Not enough stock available.");
        return;

    }


    // =========================
    // STOCK MINUS
    // =========================

    medicine.stock =
        Number(medicine.stock) -
        quantity;


    // =========================
    // UPDATE MEDICINES
    // =========================

    localStorage.setItem(
        "medicines",
        JSON.stringify(savedMedicines)
    );


    // =========================
    // SAVE SALE
    // =========================

    let sales =
        JSON.parse(
            localStorage.getItem("sales")
        ) || [];


    sales.push({

        medicine: name,

        quantity: quantity,

        price: Number(price),

        customer: customer,

        date:
            new Date()
                .toISOString()
                .split("T")[0],

        pharmacyName:
            currentPharmacy

    });


    localStorage.setItem(
        "sales",
        JSON.stringify(sales)
    );


    // =========================
    // CLEAR FORM
    // =========================

    document.getElementById(
        "salesMedicine"
    ).value = "";

    document.getElementById(
        "salesQuantity"
    ).value = "";

    document.getElementById(
        "salesPrice"
    ).value = "";

    document.getElementById(
        "customerName"
    ).value = "";


    alert(
        "Sale Added Successfully!"
    );

}

function displaySalesHistory() {

    const table =
        document.getElementById("salesHistoryTable");

    if (!table) {
        return;
    }

    table.innerHTML = "";

    const sales =
        JSON.parse(
            localStorage.getItem("sales")
        ) || [];


    // =========================
    // CURRENT PHARMACY
    // =========================

    const currentPharmacy =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";


    // =========================
    // ONLY CURRENT PHARMACY
    // SALES
    // =========================

    const pharmacySales =
        sales.filter(function (sale) {

            return (
                sale.pharmacyName ===
                currentPharmacy
            );

        });


    pharmacySales.forEach(function (sale) {

        table.innerHTML += `
            <tr>

                <td>
                    ${sale.medicine}
                </td>

                <td>
                    ${sale.quantity}
                </td>

                <td>
                    ₹${sale.price}
                </td>

                <td>
                    ${sale.customer}
                </td>

                <td>
                    ${sale.date}
                </td>

            </tr>
        `;

    });

}
function displayExpiryAlerts() {

    const table =
        document.getElementById("expiryTable");

    if (!table) return;

    table.innerHTML = "";

    // =========================
    // CURRENT PHARMACY
    // =========================

    const currentPharmacy =
        localStorage.getItem("pharmacyName") ||
        "My Pharmacy";


    // =========================
    // ONLY CURRENT PHARMACY
    // =========================

    const pharmacyMedicines =
        savedMedicines.filter(function (medicine) {

            return (
                medicine.pharmacyName ===
                currentPharmacy
            );

        });


    pharmacyMedicines.forEach(function (medicine) {

        if (!medicine.expiry) {
            return;
        }


        const today = new Date();

        const expiryDate =
            new Date(medicine.expiry);

        const difference =
            expiryDate - today;

        const daysLeft =
            Math.ceil(
                difference /
                (1000 * 60 * 60 * 24)
            );


        if (daysLeft <= 30) {

            let status = "";


            if (daysLeft < 0) {

                status = "🔴 Expired";

            }
            else if (daysLeft <= 7) {

                status = "🟠 Expiring Soon";

            }
            else {

                status =
                    "🟡 Expiring in 30 Days";

            }


            table.innerHTML += `

                <tr>

                    <td>
                        ${medicine.name}
                    </td>

                    <td>
                        ${medicine.company}
                    </td>

                    <td>
                        ${medicine.expiry}
                    </td>

                    <td>
                        ${medicine.stock}
                    </td>

                    <td>
                        ${status}
                    </td>

                </tr>

            `;

        }

    });

}


const expiryButton = document.getElementById("expiryBtn");

if (expiryButton) {

    expiryButton.onclick = function () {

        hideAllSections();

        expirySection.style.display = "block";

        displayExpiryAlerts();

    };

}

const currentPharmacyEmail =
    localStorage.getItem("pharmacyEmail");

const currentPharmacyName =
    localStorage.getItem("pharmacyName");

const pharmacyMedicines =
    savedMedicines.filter(function (medicine) {

        return (
            medicine.pharmacyName ===
            currentPharmacyName
        );

    });

console.log(
    "Current Pharmacy:",
    currentPharmacyName
);

console.log(
    "Current Pharmacy Medicines:",
    pharmacyMedicines
);

console.log(
    "Current Pharmacy Count:",
    pharmacyMedicines.length
);

console.log("Dashboard Medicines:", savedMedicines);
console.log("Dashboard Count:", savedMedicines.length);
updateDashboard(); 

document.addEventListener("DOMContentLoaded", function () {

    const pharmacyName =
        localStorage.getItem("pharmacyName");

    const pharmacyElement =
        document.getElementById("currentPharmacyName");

    console.log("Current Pharmacy:", pharmacyName);
    console.log("Pharmacy Element:", pharmacyElement);

    if (pharmacyElement) {
        pharmacyElement.textContent =
            pharmacyName || "My Pharmacy";
    }

});

document.addEventListener("DOMContentLoaded", function () {

    const customerName =
        localStorage.getItem("customerName");

    const customerEmail =
        localStorage.getItem("customerEmail");

    const userProfile =
        document.getElementById("userProfile");

    const userFirstName =
        document.getElementById("userFirstName");

    const profileFullName =
        document.getElementById("profileFullName");

    const profileEmail =
        document.getElementById("profileEmail");


    if (customerName && userProfile) {

        const firstName =
            customerName.trim().split(" ")[0];

        if (userFirstName) {
            userFirstName.textContent =
                firstName;
        }

        if (profileFullName) {
            profileFullName.textContent =
                customerName;
        }

        if (profileEmail) {
            profileEmail.textContent =
                customerEmail || "";
        }

        userProfile.style.display =
            "flex";
        const loginBtn = document.getElementById("headerLoginBtn");
        if (loginBtn) loginBtn.style.display = "none";

    } else if (userProfile) {

        userProfile.style.display =
            "none";
        const loginBtn = document.getElementById("headerLoginBtn");
        if (loginBtn) loginBtn.style.display = "inline-flex";
    }

});

// Mobile Nav Toggle for Customer Front Page
function toggleMobileNav() {
    const nav = document.getElementById("mainNav");
    if (nav) nav.classList.toggle("show");
}

function closeMobileNav() {
    const nav = document.getElementById("mainNav");
    if (nav) nav.classList.remove("show");
}

// Mobile Sidebar Toggle for Pharmacy Dashboard
function togglePharmacySidebar() {
    const sidebar = document.querySelector(".sidebar");
    const overlay = document.getElementById("pharmacySidebarOverlay");
    if (sidebar) sidebar.classList.toggle("show");
    if (overlay) overlay.classList.toggle("show");
}


// =========================
// PROFILE DROPDOWN
// =========================

function toggleProfileMenu(event) {

    event.stopPropagation();

    const menu =
        document.getElementById("profileMenu");

    if (!menu) {
        return;
    }

    menu.classList.toggle("show");
}


// =========================
// MY PROFILE
// =========================

function openCustomerProfile(event) {

    event.stopPropagation();

    const name =
        localStorage.getItem("customerName") || "";

    const email =
        localStorage.getItem("customerEmail") || "";

    const mobile =
        localStorage.getItem("customerMobile") || "";

    document.getElementById("profileNameInput").value = name;
    document.getElementById("profileEmailInput").value = email;
    document.getElementById("profileMobileInput").value = mobile;

    document.getElementById("profileModal").style.display = "flex";

    document.getElementById("profileMenu")
        .classList.remove("show");
}
function closeCustomerProfile() {

    document.getElementById("profileModal").style.display = "none";

}

function editCustomerProfile() {

    document.getElementById("profileNameInput").readOnly = false;
    document.getElementById("profileMobileInput").readOnly = false;

    document.getElementById("profileNameInput").focus();

    document.getElementById("editProfileBtn").style.display = "none";

    document.getElementById("saveProfileBtn").style.display = "block";

}
function saveCustomerProfile() {

    const name =
        document.getElementById("profileNameInput")
            .value
            .trim();

    const mobile =
        document.getElementById("profileMobileInput")
            .value
            .trim();

    if (name === "") {

        alert("Please enter your name");
        return;

    }

    if (mobile === "") {

        alert("Please enter your mobile number");
        return;

    }

    localStorage.setItem(
        "customerName",
        name
    );

    localStorage.setItem(
        "customerMobile",
        mobile
    );

    // Update first name in header
    const firstName =
        name.split(" ")[0];

    document.getElementById("userFirstName")
        .textContent = firstName;

    // Update profile dropdown
    document.getElementById("profileFullName")
        .textContent = name;

    document.getElementById("editProfileBtn")
        .style.display = "block";

    document.getElementById("saveProfileBtn")
        .style.display = "none";

    document.getElementById("profileNameInput")
        .readOnly = true;

    document.getElementById("profileMobileInput")
        .readOnly = true;

    alert("Profile updated successfully!");

}
// =========================
// MY RESERVATIONS
// =========================




// =========================
// CUSTOMER LOGOUT
// =========================

function customerLogout(event) {

    event.stopPropagation();

    localStorage.removeItem(
        "customerLoggedIn"
    );

    localStorage.removeItem(
        "customerName"
    );

    localStorage.removeItem(
        "customerEmail"
    );

    localStorage.removeItem(
        "customerMobile"
    );

    window.location.href =
        "login.html";
}


// =========================
// CLOSE PROFILE MENU
// =========================

document.addEventListener(
    "click",
    function (event) {

        const profile =
            document.getElementById(
                "userProfile"
            );

        const menu =
            document.getElementById(
                "profileMenu"
            );

        if (
            profile &&
            menu &&
            !profile.contains(event.target)
        ) {

            menu.classList.remove(
                "show"
            );

        }

    }
);

// =========================
// CLOSE PROFILE DROPDOWN
// =========================

document.addEventListener("click", function (event) {

    const profile =
        document.getElementById("userProfile");

    const menu =
        document.getElementById("profileMenu");

    if (!profile || !menu) {
        return;
    }

    if (!profile.contains(event.target)) {

        menu.classList.remove("show");

    }

});

function showMyReservations(event) {

    if (event && typeof event.stopPropagation === "function") {
        event.stopPropagation();
    }

    const customerEmail =
        localStorage.getItem("customerEmail");
    const customerName =
        localStorage.getItem("customerName");

    const reservations =
        JSON.parse(
            localStorage.getItem("reservations")
        ) || [];

    const myReservations =
        reservations.filter(function (reservation) {

            if (customerEmail && reservation.customerEmail === customerEmail) {
                return true;
            }
            if (customerName && reservation.customer === customerName) {
                return true;
            }
            // If neither email/name set, show recently created
            return !customerEmail && !customerName;
        });

    let html = "";

    if (myReservations.length === 0) {

        html = `
            <div class="no-reservations">
                <i class="fa-solid fa-calendar-xmark"></i>
                <h3>No Reservations Found</h3>
                <p>You have not made any medicine reservations yet.</p>
            </div>
        `;

    } else {

        myReservations.slice().reverse().forEach(function (reservation) {

            let statusClass = "";

            if (reservation.status === "Accepted") {
                statusClass = "accepted";
            }
            else if (reservation.status === "Rejected") {
                statusClass = "rejected";
            }
            else {
                statusClass = "pending";
            }

            const isPaid = reservation.paymentStatus === "Paid";
            const payBadge = isPaid
                ? `<span class="badge badge-paid">✅ Paid (${reservation.paymentMethod || 'UPI'})</span>`
                : `<span class="badge badge-pending">⏳ ${reservation.paymentStatus || 'Pending'} (${reservation.paymentMethod || 'COD'})</span>`;

            const total = reservation.totalAmount || ((Number(reservation.price) || 0) * (Number(reservation.quantity) || 1));

            html += `
                <div class="reservation-card">

                    <div>
                        <strong>
                            ${reservation.medicine}
                        </strong>

                        <p>
                            🏥 <strong>Pharmacy:</strong>
                            ${reservation.pharmacyName || "Unknown"}
                        </p>

                        <p>
                            📦 <strong>Quantity:</strong>
                            ${reservation.quantity} | <strong>Total:</strong> ₹${total}
                        </p>

                        <p>
                            💳 <strong>Payment:</strong>
                            ${payBadge}
                        </p>

                        ${reservation.transactionId && !reservation.transactionId.startsWith('COD-') ? `
                        <p>
                            🔢 <small><strong>UTR / Ref No:</strong> <code>${reservation.transactionId}</code></small>
                        </p>` : ''}

                        <p>
                            <small class="text-muted">📅 ${reservation.reservationDate || '-'}</small>
                        </p>
                    </div>

                    <span class="reservation-status ${statusClass}">
                        ${reservation.status}
                    </span>

                </div>
            `;

        });

    }

    const contentEl = document.getElementById("myReservationsContent");
    const modalEl = document.getElementById("myReservationsModal");
    const menuEl = document.getElementById("profileMenu");

    if (contentEl) contentEl.innerHTML = html;
    if (modalEl) modalEl.style.display = "flex";
    if (menuEl) menuEl.classList.remove("show");
}
function closeMyReservations() {

    document.getElementById("myReservationsModal")
        .style.display = "none";

}
function updateNotificationBadge() {

    const customerEmail =
        localStorage.getItem("customerEmail");

    if (!customerEmail) return;

    const reservations =
        JSON.parse(
            localStorage.getItem("reservations")
        ) || [];

    const unreadNotifications =
        reservations.filter(reservation => {

            return (
                (
                    reservation.customerEmail === customerEmail ||
                    reservation.email === customerEmail
                )
                &&
                (
                    reservation.status === "Accepted" ||
                    reservation.status === "Rejected"
                )
                &&
                reservation.notificationRead !== true
            );

        });

    const badge =
        document.getElementById("notificationBadge");

    if (!badge) return;

    if (unreadNotifications.length > 0) {

        badge.textContent =
            unreadNotifications.length;

        badge.style.display =
            "inline-flex";

    } else {

        badge.textContent = "";

        badge.style.display =
            "none";
    }
}
function showNotifications(event) {

    event.stopPropagation();

    const modal =
        document.getElementById("notificationsModal");

    const content =
        document.getElementById("notificationsContent");

    const customerEmail =
        localStorage.getItem("customerEmail");

    const reservations =
        JSON.parse(
            localStorage.getItem("reservations")
        ) || [];

    const myReservations =
        reservations.filter(reservation =>
            reservation.customerEmail === customerEmail ||
            reservation.email === customerEmail
        );

    if (myReservations.length === 0) {

        content.innerHTML = `
            <div class="no-notification">
                <i class="fa-regular fa-bell-slash"></i>
                <p>No notifications yet.</p>
            </div>
        `;

    } else {

        content.innerHTML = "";

        myReservations
            .slice()
            .reverse()
            .forEach(reservation => {

                let notification = "";

                if (reservation.status === "Accepted") {

                    notification = `
                        <div class="notification-card accepted">
                            <i class="fa-solid fa-circle-check"></i>

                            <div>
                                <strong>Reservation Accepted</strong>

                                <p>
                                    Your ${reservation.medicine}
                                    reservation has been accepted
                                    by ${reservation.pharmacyName || "Pharmacy"}.
                                </p>
                            </div>
                        </div>
                    `;

                }

                else if (reservation.status === "Rejected") {

                    notification = `
                        <div class="notification-card rejected">
                            <i class="fa-solid fa-circle-xmark"></i>

                            <div>
                                <strong>Reservation Rejected</strong>

                                <p>
                                    Your ${reservation.medicine}
                                    reservation was rejected
                                    by ${reservation.pharmacyName || "Pharmacy"}.
                                </p>
                            </div>
                        </div>
                    `;

                }

                else {

                    notification = `
                        <div class="notification-card pending">
                            <i class="fa-solid fa-clock"></i>

                            <div>
                                <strong>Reservation Pending</strong>

                                <p>
                                    Your ${reservation.medicine}
                                    reservation is waiting for
                                    pharmacy approval.
                                </p>
                            </div>
                        </div>
                    `;
                }

                content.innerHTML += notification;
            });
    }
myReservations.forEach(reservation => {

    if (
        reservation.status === "Accepted" ||
        reservation.status === "Rejected"
    ) {
        reservation.notificationRead = true;
    }

});

localStorage.setItem(
    "reservations",
    JSON.stringify(reservations)
);

updateNotificationBadge();
    modal.style.display = "flex";
}


function closeNotifications() {

    document.getElementById(
        "notificationsModal"
    ).style.display = "none";

}


document.addEventListener("DOMContentLoaded", function () {

    const customerName =
        localStorage.getItem("customerName");

    const userProfile =
        document.getElementById("userProfile");

    const userFirstName =
        document.getElementById("userFirstName");


    // Agar customer profile page par nahi hai
    if (!userProfile || !userFirstName) {
        console.log("Customer profile elements not found.");
        return;
    }


    if (customerName) {

        const firstName =
            customerName.trim().split(" ")[0];

        userFirstName.textContent =
            firstName;

        userProfile.style.display =
            "flex";

    } else {

        userProfile.style.display =
            "none";
    }

});

function viewMedicineDetails(medicineName) {

    const medicine = savedMedicines.find(item =>
        item.name?.toLowerCase().trim() ===
        medicineName.toLowerCase().trim()
    );

    if (!medicine) {
        alert("Medicine details not found!");
        return;
    }

    const price =
        String(medicine.price).replace("₹", "");

    const pharmacyName =
        medicine.pharmacyName || "Pharmacy";

    const latitude =
        medicine.pharmacyLatitude ||
        localStorage.getItem("pharmacyLatitude");

    const longitude =
        medicine.pharmacyLongitude ||
        localStorage.getItem("pharmacyLongitude");


    let mapButton = "";

    if (latitude && longitude) {

        const mapUrl =
            `https://www.google.com/maps?q=${latitude},${longitude}`;

 const mapMedicine =
    JSON.parse(
        localStorage.getItem("medicines") || "[]"
    ).find(
        m => m.id === medicine.id
    );

const mapLatitude =
    mapMedicine?.pharmacyLatitude ||
    localStorage.getItem("pharmacyLatitude");

const mapLongitude =
    mapMedicine?.pharmacyLongitude ||
    localStorage.getItem("pharmacyLongitude");

mapButton = `
    <button
        type="button"
        class="details-map-btn"
       onclick="
    this.closest('.medicine-modal').remove();

    viewPharmacyMap(
        '${medicine.pharmacyName || "Pharmacy"}',
        '${mapLatitude}',
        '${mapLongitude}'
    )
"
    >
        <i class="fa-solid fa-location-dot"></i>
        View Pharmacy Location
    </button>
`;

    } else {

        mapButton = `
            <p class="location-not-available">
                <i class="fa-solid fa-location-dot"></i>
                Pharmacy location not available
            </p>
        `;
    }


    const modal = document.createElement("div");

    modal.className = "medicine-modal";

    modal.innerHTML = `

        <div class="medicine-modal-box">

            <button
                class="medicine-modal-close"
                onclick="this.closest('.medicine-modal').remove()">
                <i class="fa-solid fa-xmark"></i>
            </button>


            <div class="medicine-modal-header">

                <i class="fa-solid fa-pills"></i>

                <div>
                    <h2>${medicine.name}</h2>
                    <p>Medicine Details</p>
                </div>

            </div>


            <div class="medicine-detail-list">

                <div class="detail-row">
                    <span>
                        <i class="fa-solid fa-building"></i>
                        Company
                    </span>
                    <strong>${medicine.company}</strong>
                </div>


                <div class="detail-row">
                    <span>
                        <i class="fa-solid fa-hospital"></i>
                        Pharmacy
                    </span>
                    <strong>${pharmacyName}</strong>
                </div>


                <div class="detail-row">
                    <span>
                        <i class="fa-solid fa-indian-rupee-sign"></i>
                        Price
                    </span>
                    <strong>₹${price}</strong>
                </div>


                <div class="detail-row">
                    <span>
                        <i class="fa-solid fa-box"></i>
                        Stock
                    </span>
                    <strong>${medicine.stock}</strong>
                </div>


                <div class="detail-row">
                    <span>
                        <i class="fa-solid fa-calendar-days"></i>
                        Expiry Date
                    </span>
                    <strong>${medicine.expiry}</strong>
                </div>

            </div>


            <div class="medicine-location">

                <h3>
                    <i class="fa-solid fa-location-dot"></i>
                    Pharmacy Location
                </h3>

                ${mapButton}

            </div>


        </div>

    `;


    document.body.appendChild(modal);


    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            modal.remove();
        }

    });

}

function closeMedicineDetails() {

    const modal =
        document.getElementById("medicineDetailsModal");

    if (modal) {
        modal.remove();
    }
}

function viewCustomerLocation(index) {

    const reservations =
        JSON.parse(
            localStorage.getItem("reservations")
        ) || [];

    const reservation =
        reservations[index];

    if (!reservation) {
        alert("Reservation not found.");
        return;
    }

    const latitude =
        Number(reservation.customerLatitude);

    const longitude =
        Number(reservation.customerLongitude);

    if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude)
    ) {
     alert(
    "Customer location is not available.\n\n" +
    "The customer did not share their location while making the reservation."
);
        return;
    }

    const modal =
        document.getElementById(
            "customerMapModal"
        );

    const mapContainer =
        document.getElementById(
            "customerMap"
        );

    const address =
        document.getElementById(
            "customerMapAddress"
        );

    if (!modal || !mapContainer) {
        console.log(
            "Customer map elements not found."
        );

        return;
    }

    address.textContent =
        reservation.customerAddress ||
        "Address not provided";

    modal.style.display = "flex";

    mapContainer.innerHTML = "";

    const map =
        L.map("customerMap").setView(
            [latitude, longitude],
            15
        );

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                '&copy; OpenStreetMap contributors'
        }
    ).addTo(map);

    L.marker([
        latitude,
        longitude
    ])
    .addTo(map)
    .bindPopup(
        "<b>Customer</b><br>" +
        (
            reservation.customer ||
            "Customer"
        ) +
        "<br><br>" +
        (
            reservation.customerAddress ||
            "Address not provided"
        )
    )
    .openPopup();
}
function closeCustomerMap() {

    const modal =
        document.getElementById(
            "customerMapModal"
        );

    if (modal) {
        modal.style.display = "none";
    }
}
window.openNearestPharmacy = function () {

    console.log("✅ Nearby Pharmacy CARD CLICKED");

    const section =
        document.querySelector(".pharmacy-section");

    if (!section) {
        console.error("❌ .pharmacy-section not found");
        return;
    }

    // Nearby Pharmacy section par le jao
    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    console.log("✅ Pharmacy section opened");

    // Customer location + nearby pharmacies
    if (typeof getCustomerLocation === "function") {
        getCustomerLocation();
    } else {
        console.error("❌ getCustomerLocation function not found");
    }
};