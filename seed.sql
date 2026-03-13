USE `Vonnys_Stitches_DB`;
/*
-- =========================
-- Seed: Suppliers
-- =========================
INSERT INTO Suppliers (SupplierName, ContactName, PhoneNumber, Email, Address) VALUES
('Kente World Fabrics', 'Kwame Owusu', '0241234567', 'kwame@kenteworld.com', 'Makola Market, Accra'),
('Premium Wool Imports', 'Abena Mensah', '0247654321', 'abena@premiumwool.com', 'Adum, Kumasi'),
('Cotton & Co.', 'Kojo Bediako', '0269988776', 'kojo@cottonco.com', 'Kejetia Market, Kumasi'),
('African Prints Ltd', 'Ama Serwaa', '0205554433', 'ama@africanprints.com', 'Tema Industrial Area, Tema'),
('Silky Touch Fabrics', 'Yaw Boateng', '0273332211', 'yaw@silkytouch.com', 'Takoradi Central Market, Takoradi');

-- =========================
-- Seed: Materials
-- =========================
INSERT INTO Materials (MaterialName, MaterialType, UnitPrice, QuantityInStock, SupplierID) VALUES
('Kente Fabric - Premium', 'Kente', 350.00, 20.00, 1),
('Italian Wool - Navy Blue', 'Wool', 500.00, 15.00, 2),
('Cotton - White Plain', 'Cotton', 150.00, 50.00, 3),
('African Wax Print - Ankara', 'Ankara', 200.00, 40.00, 4),
('Silk - Royal Blue', 'Silk', 450.00, 10.00, 5),
('Kente Fabric - Standard', 'Kente', 250.00, 30.00, 1),
('Italian Wool - Charcoal Grey', 'Wool', 520.00, 12.00, 2),
('Cotton - Black Plain', 'Cotton', 160.00, 45.00, 3),
('African Wax Print - Multi-color', 'Ankara', 220.00, 35.00, 4),
('Silk - Maroon', 'Silk', 470.00, 8.00, 5);

-- =========================
-- Seed: Customers
-- =========================
INSERT INTO Customers (FirstName, LastName, PhoneNumber, Email, Address, City) VALUES
('Kwame', 'Mensah', '0241234001', 'kwame.mensah@example.com', '12 Oxford St', 'Osu'),
('Ama', 'Boateng', '0241234002', 'ama.boateng@example.com', '45 Adenta Housing', 'Madina'),
('Yaw', 'Owusu', '0207008001', 'yaw.owusu@example.com', '32 Asokwa Lane', 'Kumasi'),
('Akua', 'Agyeman', '0271002001', 'akua.agyeman@example.com', '14 Ridge Road', 'Takoradi'),
('Kojo', 'Adomako', '0551003001', 'kojo.adomako@example.com', '22 High Street', 'Cape Coast'),
('Afia', 'Nyarko', '0234005001', 'afia.nyarko@example.com', '67 Oyarifa Estates', 'Accra'),
('Kofi', 'Badu', '0264006001', 'kofi.badu@example.com', '9 Ayeduase Road', 'Kumasi'),
('Esi', 'Appiah', '0244007001', 'esi.appiah@example.com', '78 Nungua Barrier', 'Accra'),
('Yaw', 'Darko', '0544008001', 'yaw.darko@example.com', '54 Fijai Street', 'Sekondi'),
('Abena', 'Osei', '0594009001', 'abena.osei@example.com', '5 Community 18', 'Tema'),
('Michael', 'Owusu', '0245556001', 'michael.owusu@example.com', 'Plot 4, Kasoa', 'Kasoa'),
('Nana', 'Koomson', '0204445001', 'nana.koomson@example.com', '8 Gold St', 'Obuasi'),
('Samuel', 'Ampofo', '0278889001', 'samuel.ampofo@example.com', '11 Market Lane', 'Nkawkaw'),
('Sandra', 'Bempong', '0257778001', 'sandra.bempong@example.com', '3 Station Rd', 'Nsawam'),
('Joseph', 'Tetteh', '0559990001', 'joseph.tetteh@example.com', '4 Madina Ave', 'Madina');

-- =========================
-- Seed: Employees
-- =========================
INSERT INTO Employees (FirstName, LastName, Role, PhoneNumber, Email, HireDate) VALUES
('Yvonne', 'Owusu', 'Owner/Tailor', '0240001111', 'yvonne.owusu@vonnyss.com', '2020-01-01'),
('Kwesi', 'Mensah', 'Tailor', '0241112222', 'kwesi.mensah@vonnyss.com', '2021-03-15'),
('Akosua', 'Boateng', 'Seamstress', '0242223333', 'akosua.boateng@vonnyss.com', '2022-05-10'),
('Kojo', 'Amoako', 'Cutter', '0243334444', 'kojo.amoako@vonnyss.com', '2022-08-01'),
('Ama', 'Darko', 'Designer', '0244445555', 'ama.darko@vonnyss.com', '2023-02-20'),
('Yaw', 'Opoku', 'Delivery', '0245556666', 'yaw.opoku@vonnyss.com', '2023-06-01'),
('Abena', 'Osei', 'Delivery', '0246667777', 'abena.osei@vonnyss.com', '2023-06-15'),
('Kofi', 'Badu', 'Sales', '0247778888', 'kofi.badu@vonnyss.com', '2024-01-10'),
('Afia', 'Nyarko', 'Sales', '0248889999', 'afia.nyarko@vonnyss.com', '2024-02-12'),
('Michael', 'Owusu', 'Assistant Tailor', '0249990000', 'michael.owusu@vonnyss.com', '2024-09-01');

-- =========================
-- Seed: Measurements
-- Insert some measurements for customers (we need these before linking to orders)
-- =========================
INSERT INTO Measurements (CustomerID, DateTaken, Chest, Waist, Hips, SleeveLength, ShoulderWidth, Inseam, Neck, Notes) VALUES
(1, '2025-07-15', 40.00, 34.00, 38.00, 25.00, 18.00, 40.00, 15.50, 'Standard fit'),
(2, '2025-07-16', 42.00, 36.00, 40.00, 26.00, 19.00, 41.00, 16.00, 'Loose kaftan'),
(3, '2025-07-20', 38.00, 32.00, 37.00, 24.50, 17.50, 39.00, 15.00, 'Slim fit'),
(4, '2025-07-22', 44.00, 38.00, 42.00, 27.00, 20.00, 42.00, 16.50, 'Blazer'),
(5, '2025-07-25', 39.00, 31.00, 37.00, 25.00, 18.00, 40.00, 15.80, 'Casual wear'),
(6, '2025-07-28', 41.00, 33.00, 39.00, 25.50, 19.00, 41.00, 15.20, 'Formal'),
(7, '2025-08-01', 40.00, 32.00, 38.00, 25.00, 18.50, 40.50, 15.60, 'Update after weight loss'),
(8, '2025-08-02', 43.00, 35.00, 41.00, 26.50, 19.50, 41.50, 16.20, 'Wedding suit'),
(9, '2025-08-03', 38.50, 30.50, 36.50, 24.50, 17.50, 39.00, 15.10, 'Shirt & trousers'),
(10, '2025-08-04', 45.00, 37.00, 43.00, 27.50, 20.50, 43.00, 17.00, 'Kaftan'),
(11, '2025-08-05', 39.00, 31.00, 37.00, 25.00, 18.00, 40.00, 15.50, 'Updated'),
(12, '2025-08-06', 39.00, 31.00, 37.00, 25.00, 18.00, 40.00, 15.50, 'Summer suit'),
(13, '2025-08-07', 40.00, 32.00, 38.00, 25.50, 18.50, 40.50, 15.80, 'Linen suit'),
(14, '2025-08-08', 41.00, 33.00, 39.00, 26.00, 19.00, 41.00, 16.00, 'Party blazer'),
(15, '2025-08-09', 42.00, 34.00, 40.00, 26.50, 19.50, 41.50, 16.20, 'Wedding attire');

-- =========================
-- Seed: Orders
-- =========================
INSERT INTO Orders (CustomerID, EmployeeID, OrderDate, Status, TotalAmount, Notes) VALUES
(1, 2, '2025-07-15 09:30:00', 'Completed', 1200.00, '2-piece navy suit'),
(2, 1, '2025-07-20 11:00:00', 'Completed', 800.00, '3-piece black suit'),
(3, 3, '2025-07-22 14:00:00', 'Pending', 1500.00, 'Wedding outfit'),
(4, 2, '2025-07-25 10:30:00', 'Completed', 950.00, 'White kaftan'),
(5, 1, '2025-07-28 15:00:00', 'Delivered', 2000.00, 'Multiple suits and shirts'),
(6, 4, '2025-08-01 12:15:00', 'Pending', 1300.00, 'Charcoal suit'),
(7, 5, '2025-08-02 09:45:00', 'Completed', 1100.00, 'Grey blazer and trousers'),
(8, 6, '2025-08-05 16:20:00', 'Delivered', 1750.00, 'Kente kaftan set'),
(9, 7, '2025-08-06 13:10:00', 'Pending', 900.00, 'Casual shirts'),
(10, 8, '2025-08-08 10:00:00', 'Completed', 2100.00, 'Velvet blazer and suit');

-- =========================
-- Seed: OrderItems
-- Note: Quantity is meters or pieces depending on item; UnitPrice is price charged for that item unit
-- =========================
INSERT INTO OrderItems (OrderID, MaterialID, Description, Quantity, UnitPrice) VALUES
(1, 2, 'Navy wool suit - shell', 4.00, 300.00),
(1, 5, 'Silk lining', 1.50, 150.00),
(2, 7, 'Black wool suit - full', 4.50, 320.00),
(3, 1, 'Kente wedding fabric', 6.00, 350.00),
(3, 5, 'Silk accents', 1.00, 450.00),
(4, 6, 'Kente standard kaftan', 3.50, 250.00),
(5, 2, 'Multiple navy suits - wool', 9.00, 300.00),
(5, 3, 'White shirts - cotton', 6.00, 150.00),
(6, 7, 'Charcoal wool suit', 4.00, 320.00),
(7, 1, 'Grey blazer - kente trim', 3.00, 350.00),
(7, 8, 'Black trousers - cotton', 2.50, 160.00),
(8, 1, 'Premium kente set', 5.00, 350.00),
(9, 3, 'Casual shirts - white', 4.00, 150.00),
(10, 5, 'Velvet blazer shell (silk blend)', 3.50, 450.00),
(10, 2, 'Velvet suit base (wool)', 4.00, 300.00);

-- =========================
-- Seed: OrderMeasurements (link orders to which measurement record was used)
-- =========================
INSERT INTO OrderMeasurements (OrderID, MeasurementID, Notes) VALUES
(1, 1, 'Used customer 1 measurements'),
(2, 2, 'Used customer 2 measurements'),
(3, 3, 'Used customer 3 measurements'),
(4, 4, 'Used customer 4 measurements'),
(5, 5, 'Used customer 5 measurements'),
(6, 6, 'Used customer 6 measurements'),
(7, 7, 'Used customer 7 measurements'),
(8, 8, 'Used customer 8 measurements'),
(9, 9, 'Used customer 9 measurements'),
(10, 10, 'Used customer 10 measurements');

-- =========================
-- Seed: Payments
-- =========================
INSERT INTO Payments (OrderID, PaymentDate, Amount, PaymentMethod, Notes) VALUES
(1, '2025-07-16 10:00:00', 1200.00, 'MobileMoney', 'Full payment'),
(2, '2025-07-21 12:00:00', 800.00, 'Cash', 'Paid on pickup'),
(4, '2025-07-29 09:00:00', 950.00, 'MobileMoney', 'Full payment'),
(5, '2025-07-29 15:30:00', 1000.00, 'Cash', 'Partial'),
(5, '2025-07-30 11:00:00', 1000.00, 'MobileMoney', 'Partial, remainder'),
(7, '2025-08-03 14:00:00', 1100.00, 'Cash', 'Full'),
(8, '2025-08-06 17:00:00', 1750.00, 'MobileMoney', 'Full'),
(10, '2025-08-09 09:30:00', 2100.00, 'BankTransfer', 'Full');

-- =========================
-- Seed: Complaints
-- =========================
INSERT INTO Complaints (CustomerID, EmployeeID, OrderID, ComplaintDate, Description, ComplaintStatus, ResolutionNotes) VALUES
(2, 1, 2, '2025-07-22 13:00:00', 'Trouser length shorter than requested', 'Resolved', 'Alteration done, customer satisfied'),
(4, 2, 4, '2025-07-28 10:00:00', 'Jacket color slightly off', 'In Review', 'Supplier color check pending'),
(6, 3, 6, '2025-08-02 11:30:00', 'Material quality lower than expected', 'Open', NULL),
(1, 1, 1, '2025-08-05 09:00:00', 'Delivery delayed two days', 'Resolved', 'Discount on next order'),
(7, 2, 7, '2025-08-07 16:00:00', 'Buttons came loose after one wear', 'Resolved', 'Replaced buttons and reinforced');
*/
-- =========================
-- Seed: Deliveries
-- =========================
INSERT INTO Deliveries (OrderID, EmployeeID, DeliveryDate, DeliveryAddress, DeliveryStatus, Notes) VALUES
(1, 6, '2025-07-21 10:30:00', 'No. 14 Adabraka Road, Accra', 'Completed', 'Delivered to customer'),
(2, 7, '2025-07-23 12:15:00', 'Plot 88 North Kaneshie, Accra', 'Completed', 'Left with security'),
(4, 6, '2025-07-29 09:45:00', 'House 5 East Legon Hills, Accra', 'Completed', 'Delivered to compound'),
(5, 6, '2025-08-01 11:00:00', 'Behind Shell Station, Madina, Accra', 'Completed', 'Multiple packages'),
(8, 7, '2025-08-06 15:30:00', 'Opposite Methodist Church, Osu, Accra', 'Completed', 'Delivered by hand'),
(10, 6, '2025-08-09 10:15:00', 'Near Achimota Mall, Accra', 'Completed', 'Signed by customer');

-- =========================
-- Done seeding
-- =========================

