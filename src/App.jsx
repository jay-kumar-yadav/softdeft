import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import FilterPanel from './components/FilterPanel/FilterPanel';
import ProductCard from './components/ProductCard/ProductCard';
import Pagination from './components/Pagination/Pagination';
import Footer from './components/Footer/Footer';
import { products } from './data/products';
import { useFilters } from './hooks/useFilters';
import { useSorting } from './hooks/useSorting';
import { usePagination } from './hooks/usePagination';
import HeroBanner from './components/HeroBanner/HeroBanner';
import HotDeals from './components/HotDeals/HotDeals';
function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedColors, setSelectedColors] = useState({});
  
  const {
    selectedCategory,
    setSelectedCategory,
    selectedColors: filterColors,
    toggleColor,
    priceRange,
    setPriceRange,
    filteredProducts,
    resetFilters
  } = useFilters(products);
  
  const {
    sortOption,
    setSortOption,
    sortProducts
  } = useSorting();
  
  const sortedProducts = sortProducts(filteredProducts);
  
  const {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage,
    nextPage,
    prevPage
  } = usePagination(sortedProducts, 12);
  
  const handleColorSelect = (productId, color) => {
    setSelectedColors(prev => ({
      ...prev,
      [productId]: color
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
        <HeroBanner />
      </div>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <HotDeals />
          {/* Main content */}
          <div className="lg:w-3/4">
            <FilterPanel 
              totalProducts={filteredProducts.length}
              sortOption={sortOption}
              setSortOption={setSortOption}
              onToggleSidebar={() => setSidebarOpen(true)}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />
            
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <h3 className="text-lg font-medium text-gray-900">No products found</h3>
                <p className="mt-1 text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
                <button
                  onClick={resetFilters}
                  className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className={viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
                  : "space-y-6"
                }>
                  {paginatedItems.map(product => (
                    <ProductCard 
                      key={product.id}
                      product={product}
                      selectedColor={selectedColors[product.id]}
                      onColorSelect={handleColorSelect}
                    />
                  ))}
                </div>
                
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  goToPage={goToPage}
                  nextPage={nextPage}
                  prevPage={prevPage}
                />
              </>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;