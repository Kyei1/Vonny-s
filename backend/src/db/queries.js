const db = require('./connection');

class DatabaseQueries {
  // Generic CRUD operations
  static async findAll(table, options = {}) {
    let query = db(table);
    
    if (options.where) {
      query = query.where(options.where);
    }
    
    if (options.orderBy) {
      query = query.orderBy(options.orderBy.column, options.orderBy.direction || 'asc');
    }
    
    if (options.limit) {
      query = query.limit(options.limit);
    }
    
    if (options.offset) {
      query = query.offset(options.offset);
    }
    
    return await query;
  }

  static async findById(table, id) {
    return await db(table).where({ [`${table.slice(0, -1)}ID`]: id }).first();
  }

  static async create(table, data) {
    const [id] = await db(table).insert(data);
    return id;
  }

  static async update(table, id, data) {
    const idColumn = `${table.slice(0, -1)}ID`;
    return await db(table).where({ [idColumn]: id }).update(data);
  }

  static async delete(table, id) {
    const idColumn = `${table.slice(0, -1)}ID`;
    return await db(table).where({ [idColumn]: id }).del();
  }

  // Material-specific queries
  static async getMaterialStock(materialId) {
    return await db('Materials')
      .select('QuantityInStock', 'MaterialName')
      .where({ MaterialID: materialId })
      .first();
  }

  static async updateMaterialStock(materialId, newQuantity) {
    return await db('Materials')
      .where({ MaterialID: materialId })
      .update({ QuantityInStock: newQuantity });
  }

  // Order-specific queries
  static async createOrderWithItems(orderData, orderItems) {
    return await db.transaction(async (trx) => {
      // Create the order
      const [orderId] = await trx('Orders').insert(orderData);
      
      // Add order ID to each item
      const itemsWithOrderId = orderItems.map(item => ({
        ...item,
        OrderID: orderId
      }));
      
      // Create order items
      await trx('OrderItems').insert(itemsWithOrderId);
      
      return orderId;
    });
  }

  static async getOrderWithItems(orderId) {
    const order = await db('Orders')
      .select('*')
      .where({ OrderID: orderId })
      .first();
    
    if (!order) return null;
    
    const orderItems = await db('OrderItems')
      .select('*')
      .where({ OrderID: orderId });
    
    return { ...order, items: orderItems };
  }

  // Stock validation queries
  static async validateStockAvailability(items) {
    const materialIds = items.map(item => item.materialId);
    
    const materials = await db('Materials')
      .select('MaterialID', 'MaterialName', 'QuantityInStock')
      .whereIn('MaterialID', materialIds);
    
    const stockIssues = [];
    
    for (const item of items) {
      const material = materials.find(m => m.MaterialID === item.materialId);
      if (!material) {
        stockIssues.push({
          materialId: item.materialId,
          error: 'Material not found'
        });
        continue;
      }
      
      if (material.QuantityInStock < item.quantity) {
        stockIssues.push({
          materialId: item.materialId,
          materialName: material.MaterialName,
          requested: item.quantity,
          available: material.QuantityInStock,
          shortfall: item.quantity - material.QuantityInStock
        });
      }
    }
    
    return stockIssues;
  }

  // Get remaining stock after order
  static async getRemainingStock(materialIds) {
    return await db('Materials')
      .select('MaterialID', 'MaterialName', 'QuantityInStock')
      .whereIn('MaterialID', materialIds);
  }
}

module.exports = DatabaseQueries;
