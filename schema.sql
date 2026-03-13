-- Vonnys_Stitches/schema.sql
-- Charset: utf8mb4
 /*CREATE DATABASE Vonnys_Stitches_DB;
use vonnys_stitches_DB;

-- Drop tables in reverse-FK order to avoid foreign key errors
DROP TABLE IF EXISTS OrderMeasurements;
DROP TABLE IF EXISTS OrderItems;
DROP TABLE IF EXISTS Deliveries;
DROP TABLE IF EXISTS Complaints;
DROP TABLE IF EXISTS Payments;
DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Measurements;
DROP TABLE IF EXISTS Materials;
DROP TABLE IF EXISTS Suppliers;
DROP TABLE IF EXISTS Customers;
DROP TABLE IF EXISTS Employees;

 
-- ========================
-- Employees
-- ========================
CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY AUTO_INCREMENT,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Role VARCHAR(50) NOT NULL,         -- e.g., Owner, Tailor, Delivery, CustomerService
    PhoneNumber VARCHAR(20),
    Email VARCHAR(100),
    HireDate DATE,
    UNIQUE KEY ux_employees_phone (PhoneNumber)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================
-- Customers
-- ========================
CREATE TABLE Customers (
    CustomerID INT PRIMARY KEY AUTO_INCREMENT,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    PhoneNumber VARCHAR(20),
    Email VARCHAR(100),
    Address VARCHAR(255),
    City VARCHAR(100),
    UNIQUE KEY ux_customers_phone_email (PhoneNumber, Email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================
-- Suppliers
-- ========================
CREATE TABLE Suppliers (
    SupplierID INT PRIMARY KEY AUTO_INCREMENT,
    SupplierName VARCHAR(150) NOT NULL,
    ContactName VARCHAR(100),
    PhoneNumber VARCHAR(20),
    Email VARCHAR(100),
    Address VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================
-- Materials
-- ========================
CREATE TABLE Materials (
    MaterialID INT PRIMARY KEY AUTO_INCREMENT,
    MaterialName VARCHAR(150) NOT NULL,
    MaterialType VARCHAR(100),                -- e.g. Wool, Cotton, Kente, Silk
    UnitPrice DECIMAL(10,2) NOT NULL,
    QuantityInStock DECIMAL(9,2) NOT NULL DEFAULT 0, -- stored units/meters (allow decimals)
    SupplierID INT NOT NULL,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_materials_supplier FOREIGN KEY (SupplierID)
        REFERENCES Suppliers(SupplierID)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX ix_materials_supplier (SupplierID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;*/

-- ========================
-- Orders
-- ========================
CREATE TABLE Orders (
    OrderID INT PRIMARY KEY AUTO_INCREMENT,
    CustomerID INT NOT NULL,
    EmployeeID INT,     -- staff who processed/received the order
    OrderDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    Status ENUM('Pending','In Progress','Completed','Delivered','Cancelled') DEFAULT 'Pending',
    TotalAmount DECIMAL(12,2) DEFAULT 0,
    Notes TEXT,
    CONSTRAINT fk_orders_customer FOREIGN KEY (CustomerID)
        REFERENCES Customers(CustomerID)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_orders_employee FOREIGN KEY (EmployeeID)
        REFERENCES Employees(EmployeeID)
        ON DELETE SET NULL ON UPDATE CASCADE,
    INDEX ix_orders_customer (CustomerID),
    INDEX ix_orders_employee (EmployeeID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================
-- Measurements
-- ========================
CREATE TABLE Measurements (
    MeasurementID INT PRIMARY KEY AUTO_INCREMENT,
    CustomerID INT NOT NULL,
    DateTaken DATE NOT NULL,
    Chest DECIMAL(5,2),
    Waist DECIMAL(5,2),
    Hips DECIMAL(5,2),
    SleeveLength DECIMAL(5,2),
    ShoulderWidth DECIMAL(5,2),
    Inseam DECIMAL(5,2),
    Neck DECIMAL(5,2),
    Notes TEXT,
    CONSTRAINT fk_measurements_customer FOREIGN KEY (CustomerID)
        REFERENCES Customers(CustomerID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX ix_measurements_customer (CustomerID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================
-- OrderItems (junction between Orders and Materials)
-- ========================
CREATE TABLE OrderItems (
    OrderItemID INT PRIMARY KEY AUTO_INCREMENT,
    OrderID INT NOT NULL,
    MaterialID INT NOT NULL,
    Description VARCHAR(255),               -- e.g., "2-piece navy suit, slim fit"
    Quantity DECIMAL(9,2) NOT NULL,         -- meters or pieces depending on material
    UnitPrice DECIMAL(10,2) NOT NULL,       -- price charged per unit for this order item
    CONSTRAINT fk_orderitems_order FOREIGN KEY (OrderID)
        REFERENCES Orders(OrderID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_orderitems_material FOREIGN KEY (MaterialID)
        REFERENCES Materials(MaterialID)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX ix_orderitems_order (OrderID),
    INDEX ix_orderitems_material (MaterialID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================
-- OrderMeasurements (junction Orders <-> Measurements)
-- ========================
CREATE TABLE OrderMeasurements (
    OrderMeasurementID INT PRIMARY KEY AUTO_INCREMENT,
    OrderID INT NOT NULL,
    MeasurementID INT NOT NULL,
    Notes TEXT,
    CONSTRAINT fk_ordermeas_order FOREIGN KEY (OrderID)
        REFERENCES Orders(OrderID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_ordermeas_measurement FOREIGN KEY (MeasurementID)
        REFERENCES Measurements(MeasurementID)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX ix_ordermeas_order (OrderID),
    INDEX ix_ordermeas_measurement (MeasurementID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================
-- Payments
-- ========================
CREATE TABLE Payments (
    PaymentID INT PRIMARY KEY AUTO_INCREMENT,
    OrderID INT NOT NULL,
    PaymentDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    Amount DECIMAL(12,2) NOT NULL,
    PaymentMethod ENUM('Cash','MobileMoney','BankTransfer','Other') DEFAULT 'Cash',
    Notes TEXT,
    CONSTRAINT fk_payments_order FOREIGN KEY (OrderID)
        REFERENCES Orders(OrderID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX ix_payments_order (OrderID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================
-- Complaints
-- ========================
CREATE TABLE Complaints (
    ComplaintID INT PRIMARY KEY AUTO_INCREMENT,
    CustomerID INT NOT NULL,
    EmployeeID INT,     -- staff assigned to handle
    OrderID INT,        -- optional, if complaint is about a specific order
    ComplaintDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    Description TEXT NOT NULL,
    ComplaintStatus ENUM('Open','In Review','Resolved','Dismissed') DEFAULT 'Open',
    ResolutionNotes TEXT,
    CONSTRAINT fk_complaints_customer FOREIGN KEY (CustomerID)
        REFERENCES Customers(CustomerID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_complaints_employee FOREIGN KEY (EmployeeID)
        REFERENCES Employees(EmployeeID)
        ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT fk_complaints_order FOREIGN KEY (OrderID)
        REFERENCES Orders(OrderID)
        ON DELETE SET NULL ON UPDATE CASCADE,
    INDEX ix_complaints_customer (CustomerID),
    INDEX ix_complaints_employee (EmployeeID),
    INDEX ix_complaints_order (OrderID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================
-- Deliveries
-- ========================
CREATE TABLE Deliveries (
    DeliveryID INT PRIMARY KEY AUTO_INCREMENT,
    OrderID INT NOT NULL,
    EmployeeID INT,     -- delivery person
    DeliveryDate DATETIME,
    DeliveryAddress VARCHAR(255),
    DeliveryStatus ENUM('Pending','Out for Delivery','Completed','Returned') DEFAULT 'Pending',
    Notes TEXT,
    CONSTRAINT fk_deliveries_order FOREIGN KEY (OrderID)
        REFERENCES Orders(OrderID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_deliveries_employee FOREIGN KEY (EmployeeID)
        REFERENCES Employees(EmployeeID)
        ON DELETE SET NULL ON UPDATE CASCADE,
    INDEX ix_deliveries_order (OrderID),
    INDEX ix_deliveries_employee (EmployeeID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================================
-- End of schema
-- =============================================================
