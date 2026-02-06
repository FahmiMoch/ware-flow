import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export function InventoryCharts({ products }) {
  // Prepare data for stock level distribution
  const stockLevels = {
    low: products.filter(p => p.stock < 20).length,
    medium: products.filter(p => p.stock >= 20 && p.stock < 50).length,
    high: products.filter(p => p.stock >= 50).length,
  };

  const pieData = [
    { name: 'Low Stock (< 20)', value: stockLevels.low, color: '#ef4444' },
    { name: 'Medium Stock (20-49)', value: stockLevels.medium, color: '#f59e0b' },
    { name: 'High Stock (≥ 50)', value: stockLevels.high, color: '#10b981' },
  ];

  // Prepare data for top products by stock
  const topProducts = [...products]
    .sort((a, b) => b.stock - a.stock)
    .slice(0, 8)
    .map(p => ({
      name: p.name.length > 20 ? p.name.substring(0, 20) + '...' : p.name,
      stock: p.stock,
    }));

  return (
    <div className="grid grid-cols-2 gap-6 mb-8">
      {/* Stock Level Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Level Distribution</h3>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Top Products by Stock */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Products by Stock</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={topProducts} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={150} fontSize={12} />
            <Tooltip />
            <Bar dataKey="stock" fill="#2563eb" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
