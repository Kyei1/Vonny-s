const OrderService = require('../services/orderService');
const db = require('../db/connection');

// Mock the database connection for testing
jest.mock('../db/connection', () => ({
  transaction: jest.fn(),
  __esModule: true
}));

describe('OrderService', () => {
  let mockTransaction;
  let mockTrx;

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    
    // Setup mock transaction
    mockTrx = {
      insert: jest.fn(),
      select: jest.fn(),
      where: jest.fn(),
      whereIn: jest.fn(),
      decrement: jest.fn(),
      increment: jest.fn(),
      update: jest.fn(),
      first: jest.fn(),
      orderBy: jest.fn(),
      join: jest.fn(),
      count: jest.fn(),
      sum: jest.fn(),
      groupBy: jest.fn(),
      slice: jest.fn()
    };

    // Chain mock methods
    mockTrx.where.mockReturnValue(mockTrx);
    mockTrx.whereIn.mockReturnValue(mockTrx);
    mockTrx.select.mockReturnValue(mockTrx);
    mockTrx.join.mockReturnValue(mockTrx);
    mockTrx.orderBy.mockReturnValue(mockTrx);
    mockTrx.count.mockReturnValue(mockTrx);
    mockTrx.sum.mockReturnValue(mockTrx);
    mockTrx.groupBy.mockReturnValue(mockTrx);

    mockTransaction = jest.fn().mockImplementation(async (callback) => {
      return await callback(mockTrx);
    });

    db.transaction.mockImplementation(mockTransaction);
  });

  describe('createOrder', () => {
    const mockOrderData = {
      CustomerID: 1,
      EmployeeID: 2,
      measurementId: 1,
      Notes: 'Test order'
    };

    const mockOrderItems = [
      {
        materialId: 1,
        quantity: 2.0,
        unitPrice: 100.0,
        description: 'Test material 1'
      },
      {
        materialId: 2,
        quantity: 1.5,
        unitPrice: 150.0,
        description: 'Test material 2'
      }
    ];

    it('should create an order successfully when stock is available', async () => {
      // Mock stock validation - no issues
      mockTrx.select.mockResolvedValue([
        { MaterialID: 1, MaterialName: 'Material 1', QuantityInStock: 10.0 },
        { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 8.0 }
      ]);

      // Mock order creation
      mockTrx.insert.mockResolvedValue([123]); // Order ID

      // Mock order retrieval
      mockTrx.first.mockResolvedValue({
        OrderID: 123,
        CustomerID: 1,
        TotalAmount: 425.0,
        Status: 'Pending'
      });

      // Mock order items retrieval
      mockTrx.select.mockResolvedValueOnce([
        { OrderItemID: 1, OrderID: 123, MaterialID: 1, Quantity: 2.0, UnitPrice: 100.0 },
        { OrderItemID: 2, OrderID: 123, MaterialID: 2, Quantity: 1.5, UnitPrice: 150.0 }
      ]);

      // Mock remaining stock retrieval
      mockTrx.select.mockResolvedValueOnce([
        { MaterialID: 1, MaterialName: 'Material 1', QuantityInStock: 8.0 },
        { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 6.5 }
      ]);

      const result = await OrderService.createOrder(mockOrderData, mockOrderItems);

      // Verify transaction was called
      expect(db.transaction).toHaveBeenCalled();

      // Verify order was created
      expect(mockTrx.insert).toHaveBeenCalledWith({
        CustomerID: 1,
        EmployeeID: 2,
        measurementId: 1,
        Notes: 'Test order',
        TotalAmount: 425.0,
        OrderDate: expect.any(Date)
      });

      // Verify order items were created
      expect(mockTrx.insert).toHaveBeenCalledWith([
        {
          OrderID: 123,
          MaterialID: 1,
          Description: 'Test material 1',
          Quantity: 2.0,
          UnitPrice: 100.0
        },
        {
          OrderID: 123,
          MaterialID: 2,
          Description: 'Test material 2',
          Quantity: 1.5,
          UnitPrice: 150.0
        }
      ]);

      // Verify stock was decremented
      expect(mockTrx.decrement).toHaveBeenCalledWith('QuantityInStock', 2.0);
      expect(mockTrx.decrement).toHaveBeenCalledWith('QuantityInStock', 1.5);

      // Verify result structure
      expect(result).toEqual({
        order: {
          OrderID: 123,
          CustomerID: 1,
          TotalAmount: 425.0,
          Status: 'Pending',
          items: [
            { OrderItemID: 1, OrderID: 123, MaterialID: 1, Quantity: 2.0, UnitPrice: 100.0 },
            { OrderItemID: 2, OrderID: 123, MaterialID: 2, Quantity: 1.5, UnitPrice: 150.0 }
          ]
        },
        remainingStock: [
          { MaterialID: 1, MaterialName: 'Material 1', QuantityInStock: 8.0 },
          { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 6.5 }
        ],
        message: 'Order created successfully'
      });
    });

    it('should fail when stock is insufficient', async () => {
      // Mock stock validation - insufficient stock
      mockTrx.select.mockResolvedValue([
        { MaterialID: 1, MaterialName: 'Material 1', QuantityInStock: 1.0 }, // Only 1.0 available
        { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 8.0 }
      ]);

      // Mock the validateStockAvailability method to return stock issues
      jest.spyOn(OrderService, 'validateStockAvailability').mockResolvedValue([
        {
          materialId: 1,
          materialName: 'Material 1',
          requested: 2.0,
          available: 1.0,
          shortfall: 1.0,
          type: 'INSUFFICIENT_STOCK'
        }
      ]);

      await expect(OrderService.createOrder(mockOrderData, mockOrderItems))
        .rejects
        .toThrow('Insufficient stock for some materials');

      // Verify transaction was called but rolled back
      expect(db.transaction).toHaveBeenCalled();
    });

    it('should fail when material is not found', async () => {
      // Mock stock validation - material not found
      mockTrx.select.mockResolvedValue([
        { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 8.0 }
        // Material 1 is missing
      ]);

      // Mock the validateStockAvailability method to return material not found
      jest.spyOn(OrderService, 'validateStockAvailability').mockResolvedValue([
        {
          materialId: 1,
          error: 'Material not found',
          type: 'NOT_FOUND'
        }
      ]);

      await expect(OrderService.createOrder(mockOrderData, mockOrderItems))
        .rejects
        .toThrow('Insufficient stock for some materials');

      // Verify transaction was called but rolled back
      expect(db.transaction).toHaveBeenCalled();
    });

    it('should calculate total amount correctly', async () => {
      // Mock successful stock validation
      mockTrx.select.mockResolvedValue([
        { MaterialID: 1, MaterialName: 'Material 1', QuantityInStock: 10.0 },
        { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 8.0 }
      ]);

      mockTrx.insert.mockResolvedValue([123]);
      mockTrx.first.mockResolvedValue({
        OrderID: 123,
        TotalAmount: 425.0
      });
      mockTrx.select.mockResolvedValueOnce([]);
      mockTrx.select.mockResolvedValueOnce([]);

      await OrderService.createOrder(mockOrderData, mockOrderItems);

      // Verify total amount calculation: (2.0 * 100.0) + (1.5 * 150.0) = 425.0
      expect(mockTrx.insert).toHaveBeenCalledWith(
        expect.objectContaining({
          TotalAmount: 425.0
        })
      );
    });

    it('should create order-measurement link when measurementId is provided', async () => {
      // Mock successful stock validation
      mockTrx.select.mockResolvedValue([
        { MaterialID: 1, MaterialName: 'Material 1', QuantityInStock: 10.0 },
        { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 8.0 }
      ]);

      mockTrx.insert.mockResolvedValue([123]);
      mockTrx.first.mockResolvedValue({ OrderID: 123 });
      mockTrx.select.mockResolvedValueOnce([]);
      mockTrx.select.mockResolvedValueOnce([]);

      await OrderService.createOrder(mockOrderData, mockOrderItems);

      // Verify order-measurement link was created
      expect(mockTrx.insert).toHaveBeenCalledWith({
        OrderID: 123,
        MeasurementID: 1,
        Notes: 'Linked during order creation'
      });
    });

    it('should not create order-measurement link when measurementId is not provided', async () => {
      const orderDataWithoutMeasurement = { ...mockOrderData };
      delete orderDataWithoutMeasurement.measurementId;

      // Mock successful stock validation
      mockTrx.select.mockResolvedValue([
        { MaterialID: 1, MaterialName: 'Material 1', QuantityInStock: 10.0 },
        { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 8.0 }
      ]);

      mockTrx.insert.mockResolvedValue([123]);
      mockTrx.first.mockResolvedValue({ OrderID: 123 });
      mockTrx.select.mockResolvedValueOnce([]);
      mockTrx.select.mockResolvedValueOnce([]);

      await OrderService.createOrder(orderDataWithoutMeasurement, mockOrderItems);

      // Verify order-measurement link was NOT created
      const insertCalls = mockTrx.insert.mock.calls;
      const orderMeasurementCall = insertCalls.find(call => 
        call[0] && call[0].MeasurementID
      );
      expect(orderMeasurementCall).toBeUndefined();
    });
  });

  describe('validateStockAvailability', () => {
    const mockOrderItems = [
      { materialId: 1, quantity: 2.0 },
      { materialId: 2, quantity: 1.5 }
    ];

    it('should return empty array when all materials have sufficient stock', async () => {
      mockTrx.select.mockResolvedValue([
        { MaterialID: 1, MaterialName: 'Material 1', QuantityInStock: 10.0 },
        { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 8.0 }
      ]);

      const result = await OrderService.validateStockAvailability(mockOrderItems, mockTrx);

      expect(result).toEqual([]);
    });

    it('should return stock issues when stock is insufficient', async () => {
      mockTrx.select.mockResolvedValue([
        { MaterialID: 1, MaterialName: 'Material 1', QuantityInStock: 1.0 },
        { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 8.0 }
      ]);

      const result = await OrderService.validateStockAvailability(mockOrderItems, mockTrx);

      expect(result).toEqual([
        {
          materialId: 1,
          materialName: 'Material 1',
          requested: 2.0,
          available: 1.0,
          shortfall: 1.0,
          type: 'INSUFFICIENT_STOCK'
        }
      ]);
    });

    it('should return error when material is not found', async () => {
      mockTrx.select.mockResolvedValue([
        { MaterialID: 2, MaterialName: 'Material 2', QuantityInStock: 8.0 }
        // Material 1 is missing
      ]);

      const result = await OrderService.validateStockAvailability(mockOrderItems, mockTrx);

      expect(result).toEqual([
        {
          materialId: 1,
          error: 'Material not found',
          type: 'NOT_FOUND'
        }
      ]);
    });
  });

  describe('getOrderById', () => {
    it('should return order with related information', async () => {
      const mockOrder = {
        OrderID: 123,
        CustomerID: 1,
        FirstName: 'John',
        LastName: 'Doe'
      };

      const mockOrderItems = [
        { OrderItemID: 1, MaterialName: 'Material 1' }
      ];

      const mockMeasurements = [
        { MeasurementID: 1, Chest: 40.0 }
      ];

      const mockPayments = [
        { PaymentID: 1, Amount: 100.0 }
      ];

      mockTrx.first.mockResolvedValue(mockOrder);
      mockTrx.select.mockResolvedValueOnce(mockOrderItems);
      mockTrx.select.mockResolvedValueOnce(mockMeasurements);
      mockTrx.select.mockResolvedValueOnce(mockPayments);

      const result = await OrderService.getOrderById(123);

      expect(result).toEqual({
        OrderID: 123,
        CustomerID: 1,
        FirstName: 'John',
        LastName: 'Doe',
        items: mockOrderItems,
        measurements: mockMeasurements,
        payments: mockPayments
      });
    });

    it('should return null when order is not found', async () => {
      mockTrx.first.mockResolvedValue(null);

      const result = await OrderService.getOrderById(999);

      expect(result).toBeNull();
    });
  });
});
