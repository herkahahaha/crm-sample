'use client';

import { useQuery } from '@tanstack/react-query';
import { getProducts, getWarehouses, getInventory, getInvoices } from '@/app/actions';
import { Package, Warehouse, FileText, AlertTriangle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { data: products } = useQuery({ queryKey: ['products'], queryFn: getProducts });
  const { data: warehouses } = useQuery({ queryKey: ['warehouses'], queryFn: getWarehouses });
  const { data: inventory } = useQuery({ queryKey: ['inventory'], queryFn: getInventory });
  const { data: invoices } = useQuery({ queryKey: ['invoices'], queryFn: getInvoices });

  const totalProducts = products?.length || 0;
  const totalWarehouses = warehouses?.length || 0;
  const totalInvoices = invoices?.length || 0;
  
  const lowStockThreshold = 100;
  const lowStockItems = inventory?.filter(inv => inv.quantity < lowStockThreshold) || [];

  const inventoryByWarehouse = warehouses?.map(w => {
    const totalQty = inventory?.filter(inv => inv.warehouseId === w.id).reduce((sum, inv) => sum + inv.quantity, 0) || 0;
    return { name: w.name, quantity: totalQty };
  }) || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Products" value={totalProducts} icon={Package} color="text-blue-600" bg="bg-blue-100" />
        <StatCard title="Warehouses" value={totalWarehouses} icon={Warehouse} color="text-indigo-600" bg="bg-indigo-100" />
        <StatCard title="Total Invoices" value={totalInvoices} icon={FileText} color="text-emerald-600" bg="bg-emerald-100" />
        <StatCard title="Low Stock Alerts" value={lowStockItems.length} icon={AlertTriangle} color="text-rose-600" bg="bg-rose-100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Inventory by Warehouse</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inventoryByWarehouse}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="quantity" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Low Stock Alerts</h2>
          {lowStockItems.length > 0 ? (
            <div className="space-y-4">
              {lowStockItems.slice(0, 5).map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-rose-50 rounded-lg border border-rose-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-rose-100 rounded-full text-rose-600">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{item.product?.name || 'Unknown Product'}</p>
                      <p className="text-sm text-slate-500">{item.warehouse?.name || 'Unknown Warehouse'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-rose-600">{item.quantity}</p>
                    <p className="text-xs text-slate-500">In Stock</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-slate-500">
              <Package className="w-12 h-12 mb-2 text-slate-300" />
              <p>All stock levels are healthy.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color, bg }: { title: string, value: number | string, icon: any, color: string, bg: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
      <div className={`p-4 rounded-full ${bg} ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
