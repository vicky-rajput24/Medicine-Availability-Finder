let selectedRole = "pharmacy";


// =========================
// ROLE SELECT
// =========================

function selectRole(role) {

    selectedRole = role;

    document
        .querySelectorAll(".tab")
        .forEach(tab => {
            tab.classList.remove("active");
        });

    document
        .getElementById(role + "Tab")
        .classList.add("active");

    const emailLabel =
        document.getElementById("emailLabel");

    const emailInput =
        document.getElementById("loginEmail");

    const registerLink =
        document.getElementById("registerLink");


    // Pharmacy

    if (role === "pharmacy") {

        emailLabel.textContent =
            "Pharmacy Email";

        emailInput.placeholder =
            "Enter pharmacy email";

        registerLink.style.display =
            "inline";
    }


    // Customer

    else if (role === "customer") {

        emailLabel.textContent =
            "Customer Email";

        emailInput.placeholder =
            "Enter your email";

        registerLink.style.display =
            "inline";
    }


    // Admin

    else if (role === "admin") {

        emailLabel.textContent =
            "Admin Email";

        emailInput.placeholder =
            "Enter admin email";

        registerLink.style.display =
            "none";
    }
}



// =========================
// REGISTER LINK
// =========================

document
    .getElementById("registerLink")
    .addEventListener("click", function (event) {

        event.preventDefault();


        // CUSTOMER REGISTER

        if (selectedRole === "customer") {

            document
                .getElementById("loginForm")
                .style.display = "none";

            document
                .getElementById("customerRegisterBox")
                .style.display = "block";

            document
                .getElementById("registerText")
                .style.display = "none";

            return;
        }


        // PHARMACY REGISTER

        if (selectedRole === "pharmacy") {

            alert(
                "Pharmacy registration will be added on this page soon."
            );

            return;
        }

    });



// =========================
// LOGIN
// =========================

document
    .getElementById("loginForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const email =
            document
                .getElementById("loginEmail")
                .value
                .trim()
                .toLowerCase();

        const password =
            document
                .getElementById("loginPassword")
                .value
                .trim();

        // Attempt live API Login if backend is running
        if (window.MediFinderApi) {
            try {
                const apiRes = await MediFinderApi.auth.login(email, password, selectedRole);
                if (apiRes) {
                    if (selectedRole === "admin") {
                        localStorage.setItem("adminLoggedIn", "true");
                        window.location.href = "admin-dashboard.html";
                        return;
                    } else if (selectedRole === "pharmacy") {
                        localStorage.setItem("pharmacyLoggedIn", "true");
                        localStorage.setItem("pharmacyName", apiRes.pharmacyName || apiRes.name || "Pharmacy");
                        localStorage.setItem("pharmacyEmail", email);
                        window.location.href = "pharmacy-dashboard.html";
                        return;
                    } else {
                        localStorage.setItem("customerLoggedIn", "true");
                        localStorage.setItem("customerName", apiRes.name || "");
                        localStorage.setItem("customerEmail", apiRes.email || email);
                        localStorage.setItem("customerMobile", apiRes.mobile || "");
                        window.location.href = "index.html";
                        return;
                    }
                }
            } catch (apiErr) {
                console.warn("[MediFinder] Live API login skipped or offline, using fallback:", apiErr.message);
            }
        }



        // =========================
        // ADMIN LOGIN
        // =========================

        const adminPass = localStorage.getItem("adminCustomPassword") || "admin123";
        if (
            selectedRole === "admin" &&
            (email === "admin@gmail.com" || email === (localStorage.getItem("adminEmail") || "admin@gmail.com")) &&
            (password === "admin123" || password === adminPass)
        ) {

            localStorage.setItem(
                "adminLoggedIn",
                "true"
            );

            window.location.href =
                "admin-dashboard.html";

            return;
        }



        // =========================
        // PHARMACY LOGIN
        // =========================

        if (
            selectedRole === "pharmacy" &&
            email.includes("pharmacy")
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


            window.location.href =
                "pharmacy-dashboard.html";

            return;
        }



        // =========================
        // CUSTOMER LOGIN
        // =========================

        if (selectedRole === "customer") {

            const customers =
                JSON.parse(
                    localStorage.getItem("customers")
                ) || [];


            const customer =
                customers.find(function (user) {

                    return (
                        user.email.toLowerCase() === email &&
                        user.password === password
                    );

                });


            if (!customer) {

                alert(
                    "Invalid customer email or password"
                );

                return;
            }


            localStorage.setItem(
                "customerLoggedIn",
                "true"
            );

            localStorage.setItem(
                "customerName",
                customer.name
            );

            localStorage.setItem(
                "customerEmail",
                customer.email
            );

            localStorage.setItem(
                "customerMobile",
                customer.mobile
            );


            window.location.href =
                "index.html";

            return;
        }



        // =========================
        // INVALID LOGIN
        // =========================

        alert(
            "Invalid email or password"
        );

    });



// =========================
// CUSTOMER REGISTRATION
// =========================

document
    .getElementById("customerRegisterForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();


        const name =
            document
                .getElementById("customerName")
                .value
                .trim();


        const mobile =
            document
                .getElementById("customerMobile")
                .value
                .trim();


        const email =
            document
                .getElementById("customerRegisterEmail")
                .value
                .trim()
                .toLowerCase();


        const password =
            document
                .getElementById("customerRegisterPassword")
                .value;


        const confirmPassword =
            document
                .getElementById("customerConfirmPassword")
                .value;



        // Password check

        if (password !== confirmPassword) {

            alert(
                "Passwords do not match"
            );

            return;
        }



        // Existing customers

        let customers =
            JSON.parse(
                localStorage.getItem("customers")
            ) || [];


        const alreadyExists =
            customers.some(
                customer =>
                    customer.email === email
            );


        if (alreadyExists) {

            alert(
                "Customer already registered with this email"
            );

            return;
        }



        // Save customer

        customers.push({

            name: name,

            mobile: mobile,

            email: email,

            password: password

        });


        localStorage.setItem(
            "customers",
            JSON.stringify(customers)
        );

        if (window.MediFinderApi) {
            try {
                await MediFinderApi.auth.register({
                    name: name,
                    mobile: mobile,
                    email: email,
                    password: password,
                    role: "CUSTOMER"
                });
            } catch (apiErr) {
                console.warn("[MediFinder] Live API register skipped or offline:", apiErr.message);
            }
        }


        alert(
            "Customer Registration Successful!"
        );



        // Reset form

        document
            .getElementById("customerRegisterForm")
            .reset();


        // Back to login

        document
            .getElementById("customerRegisterBox")
            .style.display = "none";


        document
            .getElementById("loginForm")
            .style.display = "block";


        document
            .getElementById("registerText")
            .style.display = "block";

    });