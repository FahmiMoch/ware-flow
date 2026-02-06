import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { ProductTable } from '../components/ProductTable';
import { ProductModal } from '../components/ProductModal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faSearch, faSort, faFilter } from '@fortawesome/free-solid-svg-icons';

export function ProductsPage({ 
  products, 
  onNavigate, 
  onAddProduct, 
  onEditProduct, 
  onDeleteProduct,
  onLogout
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [sortField, setSortField] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');
  const [stockFilter, setStockFilter] = useState('all');

  // Filter products by search term
  let filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.id.toString().includes(searchTerm)
  );

  // Filter by stock level
  if (stockFilter !== 'all') {
    filteredProducts = filteredProducts.filter(product => {
      if (stockFilter === 'low') return product.stock < 20;
      if (stockFilter === 'medium') return product.stock >= 20 && product.stock < 50;
      if (stockFilter === 'high') return product.stock >= 50;
      return true;
    });
  }

  // Sort products
  filteredProducts = [...filteredProducts].sort((a, b) => {
    let comparison = 0;
    if (sortField === 'id') comparison = a.id - b.id;
    else if (sortField === 'name') comparison = a.name.localeCompare(b.name);
    else if (sortField === 'stock') comparison = a.stock - b.stock;
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const handleSort = (field) => {
    if (sortField === field) setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleSave = (product) => {
    if (editingProduct && product.id) onEditProduct(product);
    else onAddProduct(product);
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      onDeleteProduct(id);
    }
  };

  const stockFilterCounts = {
    all: products.length,
    low: products.filter(p => p.stock < 20).length,
    medium: products.filter(p => p.stock >= 20 && p.stock < 50).length,
    high: products.filter(p => p.stock >= 50).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage="products" onNavigate={onNavigate} onLogout={onLogout} />
      
      <main className="max-w-[1440px] mx-auto px-6 py-8">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <FontAwesomeIcon icon={faPlus} className="h-5 w-5" />
              Add Product
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products by name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            />
          </div>

          {/* Filters and Sorting */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
            <div className="flex items-center justify-between gap-4">
              {/* Stock Level Filter */}
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faFilter} className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Filter:</span>
                <div className="flex gap-2">
                  {['all','low','medium','high'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setStockFilter(filter)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        stockFilter === filter
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {filter === 'all' && `All (${stockFilterCounts.all})`}
                      {filter === 'low' && `Low Stock (${stockFilterCounts.low})`}
                      {filter === 'medium' && `Medium (${stockFilterCounts.medium})`}
                      {filter === 'high' && `High Stock (${stockFilterCounts.high})`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Options */}
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faSort} className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Sort by:</span>
                <div className="flex gap-2">
                  {['id','name','stock'].map((field) => (
                    <button
                      key={field}
                      onClick={() => handleSort(field)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-1 ${
                        sortField === field
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {field === 'id' && 'ID'}
                      {field === 'name' && 'Name'}
                      {field === 'stock' && 'Stock'}
                      {sortField === field && (
                        <span className="text-xs">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Table */}
        <ProductTable 
          products={filteredProducts} 
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No products found. {searchTerm ? 'Try a different search term.' : 'Add your first product!'}
          </div>
        )}
      </main>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <ProductModal
          product={editingProduct}
          onSave={handleSave}
          onClose={() => {
            setIsModalOpen(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
}
