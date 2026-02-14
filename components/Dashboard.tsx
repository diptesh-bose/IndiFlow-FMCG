import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Product, RegionZone } from '../types';

interface Props {
  products: Product[];
}

const Dashboard: React.FC<Props> = ({ products }) => {
  // Aggregate data for charts
  const regionData = Object.values(RegionZone).map(zone => {
    return {
      name: zone,
      count: products.filter(p => p.primaryConsumptionRegion === zone).length
    };
  }).filter(d => d.count > 0);

  const categoryData = products.reduce((acc, curr) => {
      const existing = acc.find(a => a.name === curr.category);
      if (existing) {
          existing.value += 1;
      } else {
          acc.push({ name: curr.category, value: 1 });
      }
      return acc;
  }, [] as {name: string, value: number}[]);

  const COLORS = ['#0f766e', '#059669', '#ca8a04', '#be123c', '#4338ca'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500 font-medium">Total Products</p>
          <p className="text-3xl font-bold text-slate-800 mt-2">{products.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500 font-medium">Avg Market Demand</p>
          <p className="text-3xl font-bold text-slate-800 mt-2">
            {Math.round(products.reduce((a, b) => a + b.marketDemandScore, 0) / products.length)}/100
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500 font-medium">Active Supply Nodes</p>
          <p className="text-3xl font-bold text-slate-800 mt-2">
            {products.reduce((a, b) => a + b.supplyChain.length, 0)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-80">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Consumption by Region</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regionData} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
              <Tooltip cursor={{fill: 'transparent'}} />
              <Bar dataKey="count" fill="#0f766e" radius={[0, 4, 4, 0]} barSize={20}>
                {regionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-80">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Category Distribution</h3>
           <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{fontSize: 12}} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#4338ca" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;