import { Navbar } from '../components/Navbar';
import { StatsCard } from '../components/StatsCard';
import { ProductTable } from '../components/ProductTable';
import { InventoryCharts } from '../components/InventoryCharts';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBox, faTriangleExclamation, faCartShopping } from '@fortawesome/free-solid-svg-icons';

export function DashboardPage({ products, onNavigate, onLogout }) {
  const totalProducts = products.length;
  const lowStockCount = products.filter(p => p.stock < 20).length;
  const ordersToday = 24; // Mock data

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage="dashboard" onNavigate={onNavigate} onLogout={onLogout} />
      
      <main className="max-w-[1440px] mx-auto px-6 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Products"
            value={totalProducts}
            icon={<FontAwesomeIcon icon={faBox} className="h-6 w-6 text-blue-600" />}
            iconBgColor="bg-blue-100"
          />
          <StatsCard
            title="Stock Low"
            value={lowStockCount}
            icon={<FontAwesomeIcon icon={faTriangleExclamation} className="h-6 w-6 text-amber-600" />}
            iconBgColor="bg-amber-100"
          />
          <StatsCard
            title="Orders Today"
            value={ordersToday}
            icon={<FontAwesomeIcon icon={faCartShopping} className="h-6 w-6 text-green-600" />}
            iconBgColor="bg-green-100"
          />
        </div>

        {/* Inventory Charts */}
        <InventoryCharts products={products} />

        {/* Products Table */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Products</h2>
          <ProductTable products={products.slice(0, 10)} showActions={false} />
        </div>
      </main>
    </div>
  );
}
