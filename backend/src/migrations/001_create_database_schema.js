exports.up = function(knex) {
  return knex.schema
    // Create Employees table
    .createTable('Employees', function(table) {
      table.increments('EmployeeID').primary();
      table.string('FirstName', 50).notNullable();
      table.string('LastName', 50).notNullable();
      table.string('Role', 50).notNullable(); // Owner, Tailor, Delivery, CustomerService
      table.string('PhoneNumber', 20);
      table.string('Email', 100);
      table.date('HireDate');
      table.unique('PhoneNumber', 'ux_employees_phone');
    })
    
    // Create Customers table
    .createTable('Customers', function(table) {
      table.increments('CustomerID').primary();
      table.string('FirstName', 50).notNullable();
      table.string('LastName', 50).notNullable();
      table.string('PhoneNumber', 20);
      table.string('Email', 100);
      table.string('Address', 255);
      table.string('City', 100);
      table.unique(['PhoneNumber', 'Email'], 'ux_customers_phone_email');
    })
    
    // Create Suppliers table
    .createTable('Suppliers', function(table) {
      table.increments('SupplierID').primary();
      table.string('SupplierName', 150).notNullable();
      table.string('ContactName', 100);
      table.string('PhoneNumber', 20);
      table.string('Email', 100);
      table.string('Address', 255);
    })
    
    // Create Materials table
    .createTable('Materials', function(table) {
      table.increments('MaterialID').primary();
      table.string('MaterialName', 150).notNullable();
      table.string('MaterialType', 100); // Wool, Cotton, Kente, Silk
      table.decimal('UnitPrice', 10, 2).notNullable();
      table.decimal('QuantityInStock', 9, 2).notNullable().defaultTo(0);
      table.integer('SupplierID').unsigned().notNullable();
      table.datetime('CreatedAt').defaultTo(knex.fn.now());
      
      table.foreign('SupplierID')
        .references('SupplierID')
        .inTable('Suppliers')
        .onDelete('RESTRICT')
        .onUpdate('CASCADE');
      
      table.index('SupplierID', 'ix_materials_supplier');
    })
    
    // Create Orders table
    .createTable('Orders', function(table) {
      table.increments('OrderID').primary();
      table.integer('CustomerID').unsigned().notNullable();
      table.integer('EmployeeID').unsigned(); // staff who processed/received the order
      table.datetime('OrderDate').defaultTo(knex.fn.now());
      table.enum('Status', ['Pending', 'In Progress', 'Completed', 'Delivered', 'Cancelled']).defaultTo('Pending');
      table.decimal('TotalAmount', 12, 2).defaultTo(0);
      table.text('Notes');
      
      table.foreign('CustomerID')
        .references('CustomerID')
        .inTable('Customers')
        .onDelete('RESTRICT')
        .onUpdate('CASCADE');
      
      table.foreign('EmployeeID')
        .references('EmployeeID')
        .inTable('Employees')
        .onDelete('SET NULL')
        .onUpdate('CASCADE');
      
      table.index('CustomerID', 'ix_orders_customer');
      table.index('EmployeeID', 'ix_orders_employee');
    })
    
    // Create Measurements table
    .createTable('Measurements', function(table) {
      table.increments('MeasurementID').primary();
      table.integer('CustomerID').unsigned().notNullable();
      table.date('DateTaken').notNullable();
      table.decimal('Chest', 5, 2);
      table.decimal('Waist', 5, 2);
      table.decimal('Hips', 5, 2);
      table.decimal('SleeveLength', 5, 2);
      table.decimal('ShoulderWidth', 5, 2);
      table.decimal('Inseam', 5, 2);
      table.decimal('Neck', 5, 2);
      table.text('Notes');
      
      table.foreign('CustomerID')
        .references('CustomerID')
        .inTable('Customers')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
      
      table.index('CustomerID', 'ix_measurements_customer');
    })
    
    // Create OrderItems table
    .createTable('OrderItems', function(table) {
      table.increments('OrderItemID').primary();
      table.integer('OrderID').unsigned().notNullable();
      table.integer('MaterialID').unsigned().notNullable();
      table.string('Description', 255); // e.g., "2-piece navy suit, slim fit"
      table.decimal('Quantity', 9, 2).notNullable(); // meters or pieces depending on material
      table.decimal('UnitPrice', 10, 2).notNullable(); // price charged per unit for this order item
      
      table.foreign('OrderID')
        .references('OrderID')
        .inTable('Orders')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
      
      table.foreign('MaterialID')
        .references('MaterialID')
        .inTable('Materials')
        .onDelete('RESTRICT')
        .onUpdate('CASCADE');
      
      table.index('OrderID', 'ix_orderitems_order');
      table.index('MaterialID', 'ix_orderitems_material');
    })
    
    // Create OrderMeasurements table
    .createTable('OrderMeasurements', function(table) {
      table.increments('OrderMeasurementID').primary();
      table.integer('OrderID').unsigned().notNullable();
      table.integer('MeasurementID').unsigned().notNullable();
      table.text('Notes');
      
      table.foreign('OrderID')
        .references('OrderID')
        .inTable('Orders')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
      
      table.foreign('MeasurementID')
        .references('MeasurementID')
        .inTable('Measurements')
        .onDelete('RESTRICT')
        .onUpdate('CASCADE');
      
      table.index('OrderID', 'ix_ordermeas_order');
      table.index('MeasurementID', 'ix_ordermeas_measurement');
    })
    
    // Create Payments table
    .createTable('Payments', function(table) {
      table.increments('PaymentID').primary();
      table.integer('OrderID').unsigned().notNullable();
      table.datetime('PaymentDate').defaultTo(knex.fn.now());
      table.decimal('Amount', 12, 2).notNullable();
      table.enum('PaymentMethod', ['Cash', 'MobileMoney', 'BankTransfer', 'Other']).defaultTo('Cash');
      table.text('Notes');
      
      table.foreign('OrderID')
        .references('OrderID')
        .inTable('Orders')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
      
      table.index('OrderID', 'ix_payments_order');
    })
    
    // Create Complaints table
    .createTable('Complaints', function(table) {
      table.increments('ComplaintID').primary();
      table.integer('CustomerID').unsigned().notNullable();
      table.integer('EmployeeID').unsigned(); // staff assigned to handle
      table.integer('OrderID').unsigned(); // optional, if complaint is about a specific order
      table.datetime('ComplaintDate').defaultTo(knex.fn.now());
      table.text('Description').notNullable();
      table.enum('ComplaintStatus', ['Open', 'In Review', 'Resolved', 'Dismissed']).defaultTo('Open');
      table.text('ResolutionNotes');
      
      table.foreign('CustomerID')
        .references('CustomerID')
        .inTable('Customers')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
      
      table.foreign('EmployeeID')
        .references('EmployeeID')
        .inTable('Employees')
        .onDelete('SET NULL')
        .onUpdate('CASCADE');
      
      table.foreign('OrderID')
        .references('OrderID')
        .inTable('Orders')
        .onDelete('SET NULL')
        .onUpdate('CASCADE');
      
      table.index('CustomerID', 'ix_complaints_customer');
      table.index('EmployeeID', 'ix_complaints_employee');
      table.index('OrderID', 'ix_complaints_order');
    })
    
    // Create Deliveries table
    .createTable('Deliveries', function(table) {
      table.increments('DeliveryID').primary();
      table.integer('OrderID').unsigned().notNullable();
      table.integer('EmployeeID').unsigned(); // delivery person
      table.datetime('DeliveryDate');
      table.string('DeliveryAddress', 255);
      table.enum('DeliveryStatus', ['Pending', 'Out for Delivery', 'Completed', 'Returned']).defaultTo('Pending');
      table.text('Notes');
      
      table.foreign('OrderID')
        .references('OrderID')
        .inTable('Orders')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
      
      table.foreign('EmployeeID')
        .references('EmployeeID')
        .inTable('Employees')
        .onDelete('SET NULL')
        .onUpdate('CASCADE');
      
      table.index('OrderID', 'ix_deliveries_order');
      table.index('EmployeeID', 'ix_deliveries_employee');
    });
};

exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('Deliveries')
    .dropTableIfExists('Complaints')
    .dropTableIfExists('Payments')
    .dropTableIfExists('OrderMeasurements')
    .dropTableIfExists('OrderItems')
    .dropTableIfExists('Measurements')
    .dropTableIfExists('Orders')
    .dropTableIfExists('Materials')
    .dropTableIfExists('Suppliers')
    .dropTableIfExists('Customers')
    .dropTableIfExists('Employees');
};
