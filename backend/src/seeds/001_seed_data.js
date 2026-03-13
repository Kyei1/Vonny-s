exports.seed = function(knex) {
  // Deletes ALL existing entries
  return knex('Deliveries').del()
    .then(() => knex('Complaints').del())
    .then(() => knex('Payments').del())
    .then(() => knex('OrderMeasurements').del())
    .then(() => knex('OrderItems').del())
    .then(() => knex('Orders').del())
    .then(() => knex('Measurements').del())
    .then(() => knex('Materials').del())
    .then(() => knex('Suppliers').del())
    .then(() => knex('Customers').del())
    .then(() => knex('Employees').del())
    .then(function () {
      // Inserts seed entries
      return knex('Employees').insert([
        {
          FirstName: 'Yvonne',
          LastName: 'Owusu',
          Role: 'Owner/Tailor',
          PhoneNumber: '0240001111',
          Email: 'yvonne.owusu@vonnyss.com',
          HireDate: '2020-01-01'
        },
        {
          FirstName: 'Kwesi',
          LastName: 'Mensah',
          Role: 'Tailor',
          PhoneNumber: '0241112222',
          Email: 'kwesi.mensah@vonnyss.com',
          HireDate: '2021-03-15'
        },
        {
          FirstName: 'Akosua',
          LastName: 'Boateng',
          Role: 'Seamstress',
          PhoneNumber: '0242223333',
          Email: 'akosua.boateng@vonnyss.com',
          HireDate: '2022-05-10'
        },
        {
          FirstName: 'Kojo',
          LastName: 'Amoako',
          Role: 'Cutter',
          PhoneNumber: '0243334444',
          Email: 'kojo.amoako@vonnyss.com',
          HireDate: '2022-08-01'
        },
        {
          FirstName: 'Ama',
          LastName: 'Darko',
          Role: 'Designer',
          PhoneNumber: '0244445555',
          Email: 'ama.darko@vonnyss.com',
          HireDate: '2023-02-20'
        },
        {
          FirstName: 'Yaw',
          LastName: 'Opoku',
          Role: 'Delivery',
          PhoneNumber: '0245556666',
          Email: 'yaw.opoku@vonnyss.com',
          HireDate: '2023-06-01'
        },
        {
          FirstName: 'Abena',
          LastName: 'Osei',
          Role: 'Delivery',
          PhoneNumber: '0246667777',
          Email: 'abena.osei@vonnyss.com',
          HireDate: '2023-06-15'
        },
        {
          FirstName: 'Kofi',
          LastName: 'Badu',
          Role: 'Sales',
          PhoneNumber: '0247778888',
          Email: 'kofi.badu@vonnyss.com',
          HireDate: '2024-01-10'
        },
        {
          FirstName: 'Afia',
          LastName: 'Nyarko',
          Role: 'Sales',
          PhoneNumber: '0248889999',
          Email: 'afia.nyarko@vonnyss.com',
          HireDate: '2024-02-12'
        },
        {
          FirstName: 'Michael',
          LastName: 'Owusu',
          Role: 'Assistant Tailor',
          PhoneNumber: '0249990000',
          Email: 'michael.owusu@vonnyss.com',
          HireDate: '2024-09-01'
        }
      ]);
    })
    .then(function() {
      return knex('Suppliers').insert([
        {
          SupplierName: 'Kente World Fabrics',
          ContactName: 'Kwame Owusu',
          PhoneNumber: '0241234567',
          Email: 'kwame@kenteworld.com',
          Address: 'Makola Market, Accra'
        },
        {
          SupplierName: 'Premium Wool Imports',
          ContactName: 'Abena Mensah',
          PhoneNumber: '0247654321',
          Email: 'abena@premiumwool.com',
          Address: 'Adum, Kumasi'
        },
        {
          SupplierName: 'Cotton & Co.',
          ContactName: 'Kojo Bediako',
          PhoneNumber: '0269988776',
          Email: 'kojo@cottonco.com',
          Address: 'Kejetia Market, Kumasi'
        },
        {
          SupplierName: 'African Prints Ltd',
          ContactName: 'Ama Serwaa',
          PhoneNumber: '0205554433',
          Email: 'ama@africanprints.com',
          Address: 'Tema Industrial Area, Tema'
        },
        {
          SupplierName: 'Silky Touch Fabrics',
          ContactName: 'Yaw Boateng',
          PhoneNumber: '0273332211',
          Email: 'yaw@silkytouch.com',
          Address: 'Takoradi Central Market, Takoradi'
        }
      ]);
    })
    .then(function() {
      return knex('Materials').insert([
        {
          MaterialName: 'Kente Fabric - Premium',
          MaterialType: 'Kente',
          UnitPrice: 350.00,
          QuantityInStock: 20.00,
          SupplierID: 1
        },
        {
          MaterialName: 'Italian Wool - Navy Blue',
          MaterialType: 'Wool',
          UnitPrice: 500.00,
          QuantityInStock: 15.00,
          SupplierID: 2
        },
        {
          MaterialName: 'Cotton - White Plain',
          MaterialType: 'Cotton',
          UnitPrice: 150.00,
          QuantityInStock: 50.00,
          SupplierID: 3
        },
        {
          MaterialName: 'African Wax Print - Ankara',
          MaterialType: 'Ankara',
          UnitPrice: 200.00,
          QuantityInStock: 40.00,
          SupplierID: 4
        },
        {
          MaterialName: 'Silk - Royal Blue',
          MaterialType: 'Silk',
          UnitPrice: 450.00,
          QuantityInStock: 10.00,
          SupplierID: 5
        },
        {
          MaterialName: 'Kente Fabric - Standard',
          MaterialType: 'Kente',
          UnitPrice: 250.00,
          QuantityInStock: 30.00,
          SupplierID: 1
        },
        {
          MaterialName: 'Italian Wool - Charcoal Grey',
          MaterialType: 'Wool',
          UnitPrice: 520.00,
          QuantityInStock: 12.00,
          SupplierID: 2
        },
        {
          MaterialName: 'Cotton - Black Plain',
          MaterialType: 'Cotton',
          UnitPrice: 160.00,
          QuantityInStock: 45.00,
          SupplierID: 3
        },
        {
          MaterialName: 'African Wax Print - Multi-color',
          MaterialType: 'Ankara',
          UnitPrice: 220.00,
          QuantityInStock: 35.00,
          SupplierID: 4
        },
        {
          MaterialName: 'Silk - Maroon',
          MaterialType: 'Silk',
          UnitPrice: 470.00,
          QuantityInStock: 8.00,
          SupplierID: 5
        }
      ]);
    })
    .then(function() {
      return knex('Customers').insert([
        {
          FirstName: 'Kwame',
          LastName: 'Mensah',
          PhoneNumber: '0241234001',
          Email: 'kwame.mensah@example.com',
          Address: '12 Oxford St',
          City: 'Osu'
        },
        {
          FirstName: 'Ama',
          LastName: 'Boateng',
          PhoneNumber: '0241234002',
          Email: 'ama.boateng@example.com',
          Address: '45 Adenta Housing',
          City: 'Madina'
        },
        {
          FirstName: 'Yaw',
          LastName: 'Owusu',
          PhoneNumber: '0207008001',
          Email: 'yaw.owusu@example.com',
          Address: '32 Asokwa Lane',
          City: 'Kumasi'
        },
        {
          FirstName: 'Akua',
          LastName: 'Agyeman',
          PhoneNumber: '0271002001',
          Email: 'akua.agyeman@example.com',
          Address: '14 Ridge Road',
          City: 'Takoradi'
        },
        {
          FirstName: 'Kojo',
          LastName: 'Adomako',
          PhoneNumber: '0551003001',
          Email: 'kojo.adomako@example.com',
          Address: '22 High Street',
          City: 'Cape Coast'
        },
        {
          FirstName: 'Afia',
          LastName: 'Nyarko',
          PhoneNumber: '0234005001',
          Email: 'afia.nyarko@example.com',
          Address: '67 Oyarifa Estates',
          City: 'Accra'
        },
        {
          FirstName: 'Kofi',
          LastName: 'Badu',
          PhoneNumber: '0264006001',
          Email: 'kofi.badu@example.com',
          Address: '9 Ayeduase Road',
          City: 'Kumasi'
        },
        {
          FirstName: 'Esi',
          LastName: 'Appiah',
          PhoneNumber: '0244007001',
          Email: 'esi.appiah@example.com',
          Address: '78 Nungua Barrier',
          City: 'Accra'
        },
        {
          FirstName: 'Yaw',
          LastName: 'Darko',
          PhoneNumber: '0544008001',
          Email: 'yaw.darko@example.com',
          Address: '54 Fijai Street',
          City: 'Sekondi'
        },
        {
          FirstName: 'Abena',
          LastName: 'Osei',
          PhoneNumber: '0594009001',
          Email: 'abena.osei@example.com',
          Address: '5 Community 18',
          City: 'Tema'
        },
        {
          FirstName: 'Michael',
          LastName: 'Owusu',
          PhoneNumber: '0245556001',
          Email: 'michael.owusu@example.com',
          Address: 'Plot 4, Kasoa',
          City: 'Kasoa'
        },
        {
          FirstName: 'Nana',
          LastName: 'Koomson',
          PhoneNumber: '0204445001',
          Email: 'nana.koomson@example.com',
          Address: '8 Gold St',
          City: 'Obuasi'
        },
        {
          FirstName: 'Samuel',
          LastName: 'Ampofo',
          PhoneNumber: '0278889001',
          Email: 'samuel.ampofo@example.com',
          Address: '11 Market Lane',
          City: 'Nkawkaw'
        },
        {
          FirstName: 'Sandra',
          LastName: 'Bempong',
          PhoneNumber: '0257778001',
          Email: 'sandra.bempong@example.com',
          Address: '3 Station Rd',
          City: 'Nsawam'
        },
        {
          FirstName: 'Joseph',
          LastName: 'Tetteh',
          PhoneNumber: '0559990001',
          Email: 'joseph.tetteh@example.com',
          Address: '4 Madina Ave',
          City: 'Madina'
        }
      ]);
    })
    .then(function() {
      return knex('Measurements').insert([
        {
          CustomerID: 1,
          DateTaken: '2025-07-15',
          Chest: 40.00,
          Waist: 34.00,
          Hips: 38.00,
          SleeveLength: 25.00,
          ShoulderWidth: 18.00,
          Inseam: 40.00,
          Neck: 15.50,
          Notes: 'Standard fit'
        },
        {
          CustomerID: 2,
          DateTaken: '2025-07-16',
          Chest: 42.00,
          Waist: 36.00,
          Hips: 40.00,
          SleeveLength: 26.00,
          ShoulderWidth: 19.00,
          Inseam: 41.00,
          Neck: 16.00,
          Notes: 'Loose kaftan'
        },
        {
          CustomerID: 3,
          DateTaken: '2025-07-20',
          Chest: 38.00,
          Waist: 32.00,
          Hips: 37.00,
          SleeveLength: 24.50,
          ShoulderWidth: 17.50,
          Inseam: 39.00,
          Neck: 15.00,
          Notes: 'Slim fit'
        },
        {
          CustomerID: 4,
          DateTaken: '2025-07-22',
          Chest: 44.00,
          Waist: 38.00,
          Hips: 42.00,
          SleeveLength: 27.00,
          ShoulderWidth: 20.00,
          Inseam: 42.00,
          Neck: 16.50,
          Notes: 'Blazer'
        },
        {
          CustomerID: 5,
          DateTaken: '2025-07-25',
          Chest: 39.00,
          Waist: 31.00,
          Hips: 37.00,
          SleeveLength: 25.00,
          ShoulderWidth: 18.00,
          Inseam: 40.00,
          Neck: 15.80,
          Notes: 'Casual wear'
        },
        {
          CustomerID: 6,
          DateTaken: '2025-07-28',
          Chest: 41.00,
          Waist: 33.00,
          Hips: 39.00,
          SleeveLength: 25.50,
          ShoulderWidth: 19.00,
          Inseam: 41.00,
          Neck: 15.20,
          Notes: 'Formal'
        },
        {
          CustomerID: 7,
          DateTaken: '2025-08-01',
          Chest: 40.00,
          Waist: 32.00,
          Hips: 38.00,
          SleeveLength: 25.00,
          ShoulderWidth: 18.50,
          Inseam: 40.50,
          Neck: 15.60,
          Notes: 'Update after weight loss'
        },
        {
          CustomerID: 8,
          DateTaken: '2025-08-02',
          Chest: 43.00,
          Waist: 35.00,
          Hips: 41.00,
          SleeveLength: 26.50,
          ShoulderWidth: 19.50,
          Inseam: 41.50,
          Neck: 16.20,
          Notes: 'Wedding suit'
        },
        {
          CustomerID: 9,
          DateTaken: '2025-08-03',
          Chest: 38.50,
          Waist: 30.50,
          Hips: 36.50,
          SleeveLength: 24.50,
          ShoulderWidth: 17.50,
          Inseam: 39.00,
          Neck: 15.10,
          Notes: 'Shirt & trousers'
        },
        {
          CustomerID: 10,
          DateTaken: '2025-08-04',
          Chest: 45.00,
          Waist: 37.00,
          Hips: 43.00,
          SleeveLength: 27.50,
          ShoulderWidth: 20.50,
          Inseam: 43.00,
          Neck: 17.00,
          Notes: 'Kaftan'
        },
        {
          CustomerID: 11,
          DateTaken: '2025-08-05',
          Chest: 39.00,
          Waist: 31.00,
          Hips: 37.00,
          SleeveLength: 25.00,
          ShoulderWidth: 18.00,
          Inseam: 40.00,
          Neck: 15.50,
          Notes: 'Updated'
        },
        {
          CustomerID: 12,
          DateTaken: '2025-08-06',
          Chest: 39.00,
          Waist: 31.00,
          Hips: 37.00,
          SleeveLength: 25.00,
          ShoulderWidth: 18.00,
          Inseam: 40.00,
          Neck: 15.50,
          Notes: 'Summer suit'
        },
        {
          CustomerID: 13,
          DateTaken: '2025-08-07',
          Chest: 40.00,
          Waist: 32.00,
          Hips: 38.00,
          SleeveLength: 25.50,
          ShoulderWidth: 18.50,
          Inseam: 40.50,
          Neck: 15.80,
          Notes: 'Linen suit'
        },
        {
          CustomerID: 14,
          DateTaken: '2025-08-08',
          Chest: 41.00,
          Waist: 33.00,
          Hips: 39.00,
          SleeveLength: 26.00,
          ShoulderWidth: 19.00,
          Inseam: 41.00,
          Neck: 16.00,
          Notes: 'Party blazer'
        },
        {
          CustomerID: 15,
          DateTaken: '2025-08-09',
          Chest: 42.00,
          Waist: 34.00,
          Hips: 40.00,
          SleeveLength: 26.50,
          ShoulderWidth: 19.50,
          Inseam: 41.50,
          Neck: 16.20,
          Notes: 'Wedding attire'
        }
      ]);
    })
    .then(function() {
      return knex('Orders').insert([
        {
          CustomerID: 1,
          EmployeeID: 2,
          OrderDate: '2025-07-15 09:30:00',
          Status: 'Completed',
          TotalAmount: 1200.00,
          Notes: '2-piece navy suit'
        },
        {
          CustomerID: 2,
          EmployeeID: 1,
          OrderDate: '2025-07-20 11:00:00',
          Status: 'Completed',
          TotalAmount: 800.00,
          Notes: '3-piece black suit'
        },
        {
          CustomerID: 3,
          EmployeeID: 3,
          OrderDate: '2025-07-22 14:00:00',
          Status: 'Pending',
          TotalAmount: 1500.00,
          Notes: 'Wedding outfit'
        },
        {
          CustomerID: 4,
          EmployeeID: 2,
          OrderDate: '2025-07-25 10:30:00',
          Status: 'Completed',
          TotalAmount: 950.00,
          Notes: 'White kaftan'
        },
        {
          CustomerID: 5,
          EmployeeID: 1,
          OrderDate: '2025-07-28 15:00:00',
          Status: 'Delivered',
          TotalAmount: 2000.00,
          Notes: 'Multiple suits and shirts'
        },
        {
          CustomerID: 6,
          EmployeeID: 4,
          OrderDate: '2025-08-01 12:15:00',
          Status: 'Pending',
          TotalAmount: 1300.00,
          Notes: 'Charcoal suit'
        },
        {
          CustomerID: 7,
          EmployeeID: 5,
          OrderDate: '2025-08-02 09:45:00',
          Status: 'Completed',
          TotalAmount: 1100.00,
          Notes: 'Grey blazer and trousers'
        },
        {
          CustomerID: 8,
          EmployeeID: 6,
          OrderDate: '2025-08-05 16:20:00',
          Status: 'Delivered',
          TotalAmount: 1750.00,
          Notes: 'Kente kaftan set'
        },
        {
          CustomerID: 9,
          EmployeeID: 7,
          OrderDate: '2025-08-06 13:10:00',
          Status: 'Pending',
          TotalAmount: 900.00,
          Notes: 'Casual shirts'
        },
        {
          CustomerID: 10,
          EmployeeID: 8,
          OrderDate: '2025-08-08 10:00:00',
          Status: 'Completed',
          TotalAmount: 2100.00,
          Notes: 'Velvet blazer and suit'
        }
      ]);
    })
    .then(function() {
      return knex('OrderItems').insert([
        {
          OrderID: 1,
          MaterialID: 2,
          Description: 'Navy wool suit - shell',
          Quantity: 4.00,
          UnitPrice: 300.00
        },
        {
          OrderID: 1,
          MaterialID: 5,
          Description: 'Silk lining',
          Quantity: 1.50,
          UnitPrice: 150.00
        },
        {
          OrderID: 2,
          MaterialID: 7,
          Description: 'Black wool suit - full',
          Quantity: 4.50,
          UnitPrice: 320.00
        },
        {
          OrderID: 3,
          MaterialID: 1,
          Description: 'Kente wedding fabric',
          Quantity: 6.00,
          UnitPrice: 350.00
        },
        {
          OrderID: 3,
          MaterialID: 5,
          Description: 'Silk accents',
          Quantity: 1.00,
          UnitPrice: 450.00
        },
        {
          OrderID: 4,
          MaterialID: 6,
          Description: 'Kente standard kaftan',
          Quantity: 3.50,
          UnitPrice: 250.00
        },
        {
          OrderID: 5,
          MaterialID: 2,
          Description: 'Multiple navy suits - wool',
          Quantity: 9.00,
          UnitPrice: 300.00
        },
        {
          OrderID: 5,
          MaterialID: 3,
          Description: 'White shirts - cotton',
          Quantity: 6.00,
          UnitPrice: 150.00
        },
        {
          OrderID: 6,
          MaterialID: 7,
          Description: 'Charcoal wool suit',
          Quantity: 4.00,
          UnitPrice: 320.00
        },
        {
          OrderID: 7,
          MaterialID: 1,
          Description: 'Grey blazer - kente trim',
          Quantity: 3.00,
          UnitPrice: 350.00
        },
        {
          OrderID: 7,
          MaterialID: 8,
          Description: 'Black trousers - cotton',
          Quantity: 2.50,
          UnitPrice: 160.00
        },
        {
          OrderID: 8,
          MaterialID: 1,
          Description: 'Premium kente set',
          Quantity: 5.00,
          UnitPrice: 350.00
        },
        {
          OrderID: 9,
          MaterialID: 3,
          Description: 'Casual shirts - white',
          Quantity: 4.00,
          UnitPrice: 150.00
        },
        {
          OrderID: 10,
          MaterialID: 5,
          Description: 'Velvet blazer shell (silk blend)',
          Quantity: 3.50,
          UnitPrice: 450.00
        },
        {
          OrderID: 10,
          MaterialID: 2,
          Description: 'Velvet suit base (wool)',
          Quantity: 4.00,
          UnitPrice: 300.00
        }
      ]);
    })
    .then(function() {
      return knex('OrderMeasurements').insert([
        {
          OrderID: 1,
          MeasurementID: 1,
          Notes: 'Used customer 1 measurements'
        },
        {
          OrderID: 2,
          MeasurementID: 2,
          Notes: 'Used customer 2 measurements'
        },
        {
          OrderID: 3,
          MeasurementID: 3,
          Notes: 'Used customer 3 measurements'
        },
        {
          OrderID: 4,
          MeasurementID: 4,
          Notes: 'Used customer 4 measurements'
        },
        {
          OrderID: 5,
          MeasurementID: 5,
          Notes: 'Used customer 5 measurements'
        },
        {
          OrderID: 6,
          MeasurementID: 6,
          Notes: 'Used customer 6 measurements'
        },
        {
          OrderID: 7,
          MeasurementID: 7,
          Notes: 'Used customer 7 measurements'
        },
        {
          OrderID: 8,
          MeasurementID: 8,
          Notes: 'Used customer 8 measurements'
        },
        {
          OrderID: 9,
          MeasurementID: 9,
          Notes: 'Used customer 9 measurements'
        },
        {
          OrderID: 10,
          MeasurementID: 10,
          Notes: 'Used customer 10 measurements'
        }
      ]);
    })
    .then(function() {
      return knex('Payments').insert([
        {
          OrderID: 1,
          PaymentDate: '2025-07-16 10:00:00',
          Amount: 1200.00,
          PaymentMethod: 'MobileMoney',
          Notes: 'Full payment'
        },
        {
          OrderID: 2,
          PaymentDate: '2025-07-21 12:00:00',
          Amount: 800.00,
          PaymentMethod: 'Cash',
          Notes: 'Paid on pickup'
        },
        {
          OrderID: 4,
          PaymentDate: '2025-07-29 09:00:00',
          Amount: 950.00,
          PaymentMethod: 'MobileMoney',
          Notes: 'Full payment'
        },
        {
          OrderID: 5,
          PaymentDate: '2025-07-29 15:30:00',
          Amount: 1000.00,
          PaymentMethod: 'Cash',
          Notes: 'Partial'
        },
        {
          OrderID: 5,
          PaymentDate: '2025-07-30 11:00:00',
          Amount: 1000.00,
          PaymentMethod: 'MobileMoney',
          Notes: 'Partial, remainder'
        },
        {
          OrderID: 7,
          PaymentDate: '2025-08-03 14:00:00',
          Amount: 1100.00,
          PaymentMethod: 'Cash',
          Notes: 'Full'
        },
        {
          OrderID: 8,
          PaymentDate: '2025-08-06 17:00:00',
          Amount: 1750.00,
          PaymentMethod: 'MobileMoney',
          Notes: 'Full'
        },
        {
          OrderID: 10,
          PaymentDate: '2025-08-09 09:30:00',
          Amount: 2100.00,
          PaymentMethod: 'BankTransfer',
          Notes: 'Full'
        }
      ]);
    })
    .then(function() {
      return knex('Complaints').insert([
        {
          CustomerID: 2,
          EmployeeID: 1,
          OrderID: 2,
          ComplaintDate: '2025-07-22 13:00:00',
          Description: 'Trouser length shorter than requested',
          ComplaintStatus: 'Resolved',
          ResolutionNotes: 'Alteration done, customer satisfied'
        },
        {
          CustomerID: 4,
          EmployeeID: 2,
          OrderID: 4,
          ComplaintDate: '2025-07-28 10:00:00',
          Description: 'Jacket color slightly off',
          ComplaintStatus: 'In Review',
          ResolutionNotes: 'Supplier color check pending'
        },
        {
          CustomerID: 6,
          EmployeeID: 3,
          OrderID: 6,
          ComplaintDate: '2025-08-02 11:30:00',
          Description: 'Material quality lower than expected',
          ComplaintStatus: 'Open',
          ResolutionNotes: null
        },
        {
          CustomerID: 1,
          EmployeeID: 1,
          OrderID: 1,
          ComplaintDate: '2025-08-05 09:00:00',
          Description: 'Delivery delayed two days',
          ComplaintStatus: 'Resolved',
          ResolutionNotes: 'Discount on next order'
        },
        {
          CustomerID: 7,
          EmployeeID: 2,
          OrderID: 7,
          ComplaintDate: '2025-08-07 16:00:00',
          Description: 'Buttons came loose after one wear',
          ComplaintStatus: 'Resolved',
          ResolutionNotes: 'Replaced buttons and reinforced'
        }
      ]);
    })
    .then(function() {
      return knex('Deliveries').insert([
        {
          OrderID: 1,
          EmployeeID: 6,
          DeliveryDate: '2025-07-21 10:30:00',
          DeliveryAddress: 'No. 14 Adabraka Road, Accra',
          DeliveryStatus: 'Completed',
          Notes: 'Delivered to customer'
        },
        {
          OrderID: 2,
          EmployeeID: 7,
          DeliveryDate: '2025-07-23 12:15:00',
          DeliveryAddress: 'Plot 88 North Kaneshie, Accra',
          DeliveryStatus: 'Completed',
          Notes: 'Left with security'
        },
        {
          OrderID: 4,
          EmployeeID: 6,
          DeliveryDate: '2025-07-29 09:45:00',
          DeliveryAddress: 'House 5 East Legon Hills, Accra',
          DeliveryStatus: 'Completed',
          Notes: 'Delivered to compound'
        },
        {
          OrderID: 5,
          EmployeeID: 6,
          DeliveryDate: '2025-08-01 11:00:00',
          DeliveryAddress: 'Behind Shell Station, Madina, Accra',
          DeliveryStatus: 'Completed',
          Notes: 'Multiple packages'
        },
        {
          OrderID: 8,
          EmployeeID: 7,
          DeliveryDate: '2025-08-06 15:30:00',
          DeliveryAddress: 'Opposite Methodist Church, Osu, Accra',
          DeliveryStatus: 'Completed',
          Notes: 'Delivered by hand'
        },
        {
          OrderID: 10,
          EmployeeID: 6,
          DeliveryDate: '2025-08-09 10:15:00',
          DeliveryAddress: 'Near Achimota Mall, Accra',
          DeliveryStatus: 'Completed',
          Notes: 'Signed by customer'
        }
      ]);
    });
};
