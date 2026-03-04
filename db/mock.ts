// In-memory mock data for preview environment
export const mockData = {
  products: [
    { id: 1, name: 'Premium Coffee Beans', sku: 'COF-001', category: 'Beverages', price: '15.99', createdAt: new Date() },
    { id: 2, name: 'Organic Green Tea', sku: 'TEA-001', category: 'Beverages', price: '8.99', createdAt: new Date() },
    { id: 3, name: 'Whole Wheat Pasta', sku: 'PAS-001', category: 'Food', price: '4.50', createdAt: new Date() },
  ],
  warehouses: [
    { id: 1, name: 'Central Hub', location: 'New York, NY', manager: 'John Doe', createdAt: new Date() },
    { id: 2, name: 'West Coast Distribution', location: 'Los Angeles, CA', manager: 'Jane Smith', createdAt: new Date() },
  ],
  inventory: [
    { id: 1, productId: 1, warehouseId: 1, quantity: 500, updatedAt: new Date() },
    { id: 2, productId: 2, warehouseId: 1, quantity: 300, updatedAt: new Date() },
    { id: 3, productId: 1, warehouseId: 2, quantity: 200, updatedAt: new Date() },
  ],
  invoices: [
    { id: 1, invoiceNumber: 'INV-1001', customerName: 'Acme Corp', totalAmount: '159.90', status: 'paid', createdAt: new Date() },
    { id: 2, invoiceNumber: 'INV-1002', customerName: 'Globex Inc', totalAmount: '45.00', status: 'pending', createdAt: new Date() },
  ],
  invoiceItems: [
    { id: 1, invoiceId: 1, productId: 1, quantity: 10, unitPrice: '15.99' },
    { id: 2, invoiceId: 2, productId: 3, quantity: 10, unitPrice: '4.50' },
  ]
};

let nextId = {
  products: 4,
  warehouses: 3,
  inventory: 4,
  invoices: 3,
  invoiceItems: 3,
};

export const getNextId = (table: keyof typeof nextId) => nextId[table]++;
