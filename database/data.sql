-- ==============================================================
-- MediFinder Seed Data (MySQL 8.0+)
-- Database: medifinder_db
-- ==============================================================

USE medifinder_db;

-- 1. USERS SEED
INSERT INTO users (id, name, email, password, mobile, role, status, address) VALUES
(1, 'System Administrator', 'admin@gmail.com', 'admin123', '9876543210', 'ADMIN', 'ACTIVE', 'MediFinder HQ, New Delhi'),
(2, 'Apollo Pharmacy Manager', 'apollo.pharmacy@gmail.com', 'pharmacy123', '9811223344', 'PHARMACY', 'ACTIVE', 'Connaught Place, New Delhi'),
(3, 'MedPlus Pharmacy Manager', 'medplus.pharmacy@gmail.com', 'pharmacy123', '9822334455', 'PHARMACY', 'ACTIVE', 'Karol Bagh, New Delhi'),
(4, 'Wellness Forever Manager', 'wellness.pharmacy@gmail.com', 'pharmacy123', '9833445566', 'PHARMACY', 'ACTIVE', 'Lajpat Nagar, New Delhi'),
(5, 'Rahul Sharma', 'rahul.sharma@gmail.com', 'rahul123', '9899112233', 'CUSTOMER', 'ACTIVE', 'B-12, Sector 18, Noida'),
(6, 'Priya Patel', 'priya.patel@gmail.com', 'priya123', '9899223344', 'CUSTOMER', 'ACTIVE', 'Flat 402, Green Park, New Delhi'),
(7, 'Amit Verma', 'amit.verma@gmail.com', 'amit123', '9899334455', 'CUSTOMER', 'ACTIVE', 'House 55, South Ex Part 2, New Delhi')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 2. PHARMACIES SEED
INSERT INTO pharmacies (id, pharmacy_code, name, owner_name, license_number, phone, email, address, latitude, longitude, upi_id, opening_time, closing_time, status) VALUES
(1, 'PHARM-APOLLO-01', 'Apollo Pharmacy', 'Dr. Ramesh Kumar', 'DL-DEL-2023-99881', '+91 9811223344', 'apollo.pharmacy@gmail.com', 'Shop 4, Block B, Connaught Place, New Delhi', 28.61390000, 77.20900000, 'apollopharmacy@upi', '08:00', '22:00', 'ACTIVE'),
(2, 'PHARM-MEDPLUS-01', 'MedPlus', 'Suresh Gupta', 'DL-DEL-2022-44112', '+91 9822334455', 'medplus.pharmacy@gmail.com', '12/4 Pusa Road, Karol Bagh, New Delhi', 28.62000000, 77.21500000, 'medplus@upi', '09:00', '23:00', 'ACTIVE'),
(3, 'PHARM-WELLNESS-01', 'Wellness Forever', 'Kavita Singhal', 'DL-DEL-2024-55667', '+91 9833445566', 'wellness.pharmacy@gmail.com', 'Central Market, Lajpat Nagar II, New Delhi', 28.60500000, 77.22000000, 'wellness@upi', '24 Hours', '24 Hours', 'ACTIVE'),
(4, 'PHARM-CARE-01', 'Care Pharmacy', 'Anil Mehta', 'DL-DEL-2023-33441', '+91 9844556677', 'care.pharmacy@gmail.com', 'Main Ring Road, South Extension Part 1, New Delhi', 28.59800000, 77.22500000, 'carepharmacy@upi', '08:30', '21:30', 'ACTIVE')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 3. MEDICINES SEED
INSERT INTO medicines (id, name, company, price, stock, expiry_date, category, description, image_url, pharmacy_id, pharmacy_name, pharmacy_latitude, pharmacy_longitude, pharmacy_upi_id, opening_time, closing_time) VALUES
(1700000000001, 'Paracetamol 650mg', 'Dolo (Micro Labs)', 32.00, 45, '2026-12-31', 'Antipyretic', 'Effective for fever and mild to moderate bodily pain relief.', 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500', 1, 'Apollo Pharmacy', 28.61390000, 77.20900000, 'apollopharmacy@upi', '08:00', '22:00'),
(1700000000002, 'Azithromycin 500mg', 'Zithromax (Cipla)', 118.00, 25, '2026-10-15', 'Antibiotic', 'Broad-spectrum antibiotic used for bacterial respiratory infections.', 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500', 2, 'MedPlus', 28.62000000, 77.21500000, 'medplus@upi', '09:00', '23:00'),
(1700000000003, 'Cetirizine 10mg', 'Cetzine (Dr. Reddy\'s)', 45.00, 8, '2027-03-20', 'Antihistamine', 'Provides quick relief from allergy symptoms, sneezing, and runny nose.', 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500', 3, 'Wellness Forever', 28.60500000, 77.22000000, 'wellness@upi', '24 Hours', '24 Hours'),
(1700000000004, 'Amoxicillin 500mg', 'Mox (Sun Pharma)', 95.00, 30, '2026-11-20', 'Antibiotic', 'Penicillin-type antibiotic used to treat various bacterial infections.', 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500', 1, 'Apollo Pharmacy', 28.61390000, 77.20900000, 'apollopharmacy@upi', '08:00', '22:00'),
(1700000000005, 'Pantoprazole 40mg', 'Pan 40 (Alkem)', 120.00, 50, '2027-01-15', 'Antacid', 'Proton pump inhibitor that reduces stomach acid and heartburn.', 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500', 2, 'MedPlus', 28.62000000, 77.21500000, 'medplus@upi', '09:00', '23:00'),
(1700000000006, 'Metformin 500mg', 'Glycomet (USV)', 42.00, 60, '2027-06-30', 'Antidiabetic', 'First-line medication for the treatment of type 2 diabetes.', 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500', 4, 'Care Pharmacy', 28.59800000, 77.22500000, 'carepharmacy@upi', '08:30', '21:30'),
(1700000000007, 'Cough Syrup 100ml', 'Benadryl (Johnson & Johnson)', 110.00, 20, '2026-09-10', 'Cough & Cold', 'Relieves dry cough, throat irritation, and bronchial congestion.', 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500', 3, 'Wellness Forever', 28.60500000, 77.22000000, 'wellness@upi', '24 Hours', '24 Hours'),
(1700000000008, 'Vitamin C 500mg', 'Limcee (Abbott)', 28.00, 100, '2027-08-15', 'Supplements', 'Chewable daily immunity booster and antioxidant tablet.', 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500', 1, 'Apollo Pharmacy', 28.61390000, 77.20900000, 'apollopharmacy@upi', '08:00', '22:00')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 4. RESERVATIONS SEED
INSERT INTO reservations (id, customer_name, customer_email, customer_mobile, customer_address, medicine_id, medicine_name, quantity, unit_price, total_amount, pharmacy_id, pharmacy_name, pharmacy_latitude, pharmacy_longitude, pharmacy_upi_id, payment_method, payment_status, transaction_id, status, reservation_date) VALUES
('RES-1732600001', 'Rahul Sharma', 'rahul.sharma@gmail.com', '9899112233', 'B-12, Sector 18, Noida', 1700000000001, 'Paracetamol 650mg', 2, 32.00, 64.00, 1, 'Apollo Pharmacy', 28.61390000, 77.20900000, 'apollopharmacy@upi', 'UPI', 'COMPLETED', 'UPI90812345678', 'CONFIRMED', '2026-11-26 14:30:00'),
('RES-1732600002', 'Priya Patel', 'priya.patel@gmail.com', '9899223344', 'Flat 402, Green Park, New Delhi', 1700000000002, 'Azithromycin 500mg', 1, 118.00, 118.00, 2, 'MedPlus', 28.62000000, 77.21500000, 'medplus@upi', 'COD', 'PENDING', NULL, 'CONFIRMED', '2026-11-26 16:15:00'),
('RES-1732600003', 'Amit Verma', 'amit.verma@gmail.com', '9899334455', 'House 55, South Ex Part 2, New Delhi', 1700000000005, 'Pantoprazole 40mg', 2, 120.00, 240.00, 2, 'MedPlus', 28.62000000, 77.21500000, 'medplus@upi', 'UPI', 'COMPLETED', 'UPI90812349911', 'COMPLETED', '2026-11-27 10:00:00')
ON DUPLICATE KEY UPDATE status=VALUES(status);

-- 5. ORDERS SEED
INSERT INTO orders (id, customer_name, customer_email, customer_mobile, customer_address, pharmacy_name, total_amount, status, payment_method, items_json, order_date) VALUES
('ORD-101', 'Rahul Sharma', 'rahul.sharma@gmail.com', '9899112233', 'B-12, Sector 18, Noida', 'Apollo Pharmacy', 64.00, 'Delivered', 'UPI', '[{"medicine":"Paracetamol 650mg","qty":2,"price":32}]', '2026-11-26 14:30'),
('ORD-102', 'Priya Patel', 'priya.patel@gmail.com', '9899223344', 'Flat 402, Green Park, New Delhi', 'MedPlus', 118.00, 'Processing', 'COD', '[{"medicine":"Azithromycin 500mg","qty":1,"price":118}]', '2026-11-26 16:15'),
('ORD-103', 'Amit Verma', 'amit.verma@gmail.com', '9899334455', 'House 55, South Ex Part 2, New Delhi', 'MedPlus', 240.00, 'Delivered', 'UPI', '[{"medicine":"Pantoprazole 40mg","qty":2,"price":120}]', '2026-11-27 10:00')
ON DUPLICATE KEY UPDATE status=VALUES(status);

-- 6. PAYMENTS SEED
INSERT INTO payments (id, reservation_id, order_id, customer_name, pharmacy_name, amount, method, status, transaction_ref, payment_date) VALUES
('TXN-9021', 'RES-1732600001', 'ORD-101', 'Rahul Sharma', 'Apollo Pharmacy', 64.00, 'UPI', 'Success', 'UPI90812345678', '2026-11-26 14:32:00'),
('TXN-9022', 'RES-1732600003', 'ORD-103', 'Amit Verma', 'MedPlus', 240.00, 'UPI', 'Success', 'UPI90812349911', '2026-11-27 10:02:00'),
('TXN-9023', 'RES-1732600002', 'ORD-102', 'Priya Patel', 'MedPlus', 118.00, 'COD', 'Pending', 'COD-PENDING', '2026-11-26 16:15:00')
ON DUPLICATE KEY UPDATE status=VALUES(status);

-- 7. INVENTORY TRANSACTIONS SEED
INSERT INTO inventory_logs (id, pharmacy_id, medicine_id, medicine_name, transaction_type, quantity, unit_price, total_amount, customer_name) VALUES
(1, 1, 1700000000001, 'Paracetamol 650mg', 'SALE', 2, 32.00, 64.00, 'Rahul Sharma'),
(2, 2, 1700000000002, 'Azithromycin 500mg', 'SALE', 1, 118.00, 118.00, 'Priya Patel'),
(3, 2, 1700000000005, 'Pantoprazole 40mg', 'SALE', 2, 120.00, 240.00, 'Amit Verma'),
(4, 1, 1700000000001, 'Paracetamol 650mg', 'PURCHASE', 50, 22.00, 1100.00, 'Direct Wholesale Pharma')
ON DUPLICATE KEY UPDATE transaction_type=VALUES(transaction_type);

-- 8. COMPLAINTS SEED
INSERT INTO complaints (id, user_type, user_name, user_email, subject, message, priority, status) VALUES
('TKT-501', 'Customer', 'Rahul Sharma', 'rahul.sharma@gmail.com', 'Medicine dosage query', 'Can I take Paracetamol after food? Need clarification from the pharmacist.', 'Low', 'Resolved'),
('TKT-502', 'Customer', 'Sneha Kapoor', 'sneha.kapoor@gmail.com', 'Late delivery query', 'Ordered Cetirizine but reservation verification took 2 hours.', 'Medium', 'Open'),
('TKT-503', 'Pharmacy', 'Apollo Pharmacy', 'apollo.pharmacy@gmail.com', 'Stock Sync Verification', 'Batch ID updating for Pan 40 inventory.', 'Low', 'Resolved')
ON DUPLICATE KEY UPDATE status=VALUES(status);

-- 9. BROADCASTS SEED
INSERT INTO broadcasts (id, title, message, audience, status) VALUES
(1, 'New Real-time UPI QR Payment Live!', 'Customers can now scan pharmacy QR codes directly with PhonePe, Google Pay, and Paytm to reserve medicines instantly.', 'ALL', 'Active'),
(2, 'Monsoon Health Advisory', 'Stock up on seasonal flu and antipyretic medicines with fast local pharmacy reservation.', 'CUSTOMERS', 'Active'),
(3, 'Pharmacy Partner Guidelines 2026', 'Please keep your medicine inventory and live stock counts updated daily to ensure fast order fulfillment.', 'PHARMACIES', 'Active')
ON DUPLICATE KEY UPDATE title=VALUES(title);

-- 10. ACTIVITY LOGS SEED
INSERT INTO activity_logs (id, user_email, action, details, ip_address) VALUES
(1, 'admin@gmail.com', 'ADMIN_LOGIN', 'Admin logged into Admin Dashboard', '127.0.0.1'),
(2, 'admin@gmail.com', 'PLATFORM_CONFIG_UPDATE', 'Updated default commission rate and UPI settlement rules', '127.0.0.1'),
(3, 'apollo.pharmacy@gmail.com', 'STOCK_UPDATE', 'Updated stock for Paracetamol 650mg to 45 units', '127.0.0.1'),
(4, 'rahul.sharma@gmail.com', 'RESERVATION_CREATED', 'Reserved 2x Paracetamol 650mg with UPI payment', '127.0.0.1')
ON DUPLICATE KEY UPDATE action=VALUES(action);

-- 11. PLATFORM SETTINGS SEED
INSERT INTO platform_settings (setting_key, setting_value, description) VALUES
('platform_name', 'MediFinder', 'Public title of the application'),
('support_email', 'support@medifinder.com', 'Primary support and notification email'),
('support_phone', '+91 98765 43210', 'Helpline number displayed to users'),
('default_currency', 'INR (₹)', 'System currency symbol'),
('commission_rate', '2.5', 'Platform convenience commission percentage'),
('auto_approve_pharmacy', 'true', 'Auto-approve newly registered pharmacy partners'),
('enable_upi_payments', 'true', 'Toggle dynamic UPI QR code generator'),
('default_upi_id', 'medifinder@upi', 'Fallback merchant UPI VPA')
ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value);
