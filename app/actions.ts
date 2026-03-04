'use server';

import { db } from '../db';
import { mockData, getNextId } from '../db/mock';
import { products, warehouses, inventory, invoices, invoiceItems } from '../db/schema';
import { eq } from 'drizzle-orm';

// Products
export async function getProducts() {
  if (!db) return mockData.products;
  return await db.select().from(products);
}

export async function addProduct(data: any) {
  if (!db) {
    const newProduct = { ...data, id: getNextId('products'), createdAt: new Date() };
    mockData.products.push(newProduct);
    return newProduct;
  }
  const [newProduct] = await db.insert(products).values(data).returning();
  return newProduct;
}

export async function updateProduct(id: number, data: any) {
  if (!db) {
    const index = mockData.products.findIndex(p => p.id === id);
    if (index !== -1) {
      mockData.products[index] = { ...mockData.products[index], ...data };
      return mockData.products[index];
    }
    throw new Error('Product not found');
  }
  const [updated] = await db.update(products).set(data).where(eq(products.id, id)).returning();
  return updated;
}

export async function deleteProduct(id: number) {
  if (!db) {
    mockData.products = mockData.products.filter(p => p.id !== id);
    return { success: true };
  }
  await db.delete(products).where(eq(products.id, id));
  return { success: true };
}

// Warehouses
export async function getWarehouses() {
  if (!db) return mockData.warehouses;
  return await db.select().from(warehouses);
}

export async function addWarehouse(data: any) {
  if (!db) {
    const newWarehouse = { ...data, id: getNextId('warehouses'), createdAt: new Date() };
    mockData.warehouses.push(newWarehouse);
    return newWarehouse;
  }
  const [newWarehouse] = await db.insert(warehouses).values(data).returning();
  return newWarehouse;
}

export async function updateWarehouse(id: number, data: any) {
  if (!db) {
    const index = mockData.warehouses.findIndex(w => w.id === id);
    if (index !== -1) {
      mockData.warehouses[index] = { ...mockData.warehouses[index], ...data };
      return mockData.warehouses[index];
    }
    throw new Error('Warehouse not found');
  }
  const [updated] = await db.update(warehouses).set(data).where(eq(warehouses.id, id)).returning();
  return updated;
}

export async function deleteWarehouse(id: number) {
  if (!db) {
    mockData.warehouses = mockData.warehouses.filter(w => w.id !== id);
    return { success: true };
  }
  await db.delete(warehouses).where(eq(warehouses.id, id));
  return { success: true };
}

// Inventory
export async function getInventory() {
  if (!db) {
    return mockData.inventory.map(inv => {
      const product = mockData.products.find(p => p.id === inv.productId);
      const warehouse = mockData.warehouses.find(w => w.id === inv.warehouseId);
      return { ...inv, product, warehouse };
    });
  }
  const result = await db.select({
    id: inventory.id,
    productId: inventory.productId,
    warehouseId: inventory.warehouseId,
    quantity: inventory.quantity,
    updatedAt: inventory.updatedAt,
    product: products,
    warehouse: warehouses,
  }).from(inventory)
    .leftJoin(products, eq(inventory.productId, products.id))
    .leftJoin(warehouses, eq(inventory.warehouseId, warehouses.id));
  return result;
}

export async function updateInventory(id: number, quantity: number) {
  if (!db) {
    const index = mockData.inventory.findIndex(i => i.id === id);
    if (index !== -1) {
      mockData.inventory[index].quantity = quantity;
      mockData.inventory[index].updatedAt = new Date();
      return mockData.inventory[index];
    }
    throw new Error('Inventory not found');
  }
  const [updated] = await db.update(inventory).set({ quantity, updatedAt: new Date() }).where(eq(inventory.id, id)).returning();
  return updated;
}

// Invoices
export async function getInvoices() {
  if (!db) return mockData.invoices;
  return await db.select().from(invoices);
}

export async function addInvoice(data: any, items: any[]) {
  if (!db) {
    const newInvoice = { ...data, id: getNextId('invoices'), createdAt: new Date() };
    mockData.invoices.push(newInvoice);
    items.forEach(item => {
      mockData.invoiceItems.push({ ...item, id: getNextId('invoiceItems'), invoiceId: newInvoice.id });
    });
    return newInvoice;
  }
  
  // Transaction
  return await db.transaction(async (tx) => {
    const [newInvoice] = await tx.insert(invoices).values(data).returning();
    const itemsWithInvoiceId = items.map(item => ({ ...item, invoiceId: newInvoice.id }));
    await tx.insert(invoiceItems).values(itemsWithInvoiceId);
    return newInvoice;
  });
}

export async function updateInvoiceStatus(id: number, status: string) {
  if (!db) {
    const index = mockData.invoices.findIndex(i => i.id === id);
    if (index !== -1) {
      mockData.invoices[index].status = status;
      return mockData.invoices[index];
    }
    throw new Error('Invoice not found');
  }
  const [updated] = await db.update(invoices).set({ status }).where(eq(invoices.id, id)).returning();
  return updated;
}

export async function deleteInvoice(id: number) {
  if (!db) {
    mockData.invoices = mockData.invoices.filter(i => i.id !== id);
    mockData.invoiceItems = mockData.invoiceItems.filter(i => i.invoiceId !== id);
    return { success: true };
  }
  await db.transaction(async (tx) => {
    await tx.delete(invoiceItems).where(eq(invoiceItems.invoiceId, id));
    await tx.delete(invoices).where(eq(invoices.id, id));
  });
  return { success: true };
}
