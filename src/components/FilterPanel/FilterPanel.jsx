import { Filter, Grid, List } from 'lucide-react';

const FilterPanel = ({ 
  totalProducts, 
  sortOption, 
  setSortOption, 
  onToggleSidebar,
  viewMode,
  setViewMode
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-gray-200 pb-6 mb-6">
      <div className="flex items-center">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          All Products
        </h2>
        <span className="ml-2 text-sm text-gray-500">({totalProducts} products)</span>
      </div>
      
      <div className="flex items-center space-x-4 mt-4 md:mt-0">
        <div className="flex items-center">
          <button 
            className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-gray-100 text-gray-900' : 'text-gray-500'}`}
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
          >
            <Grid size={20} />
          </button>
          <button 
            className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-gray-100 text-gray-900' : 'text-gray-500'}`}
            onClick={() => setViewMode('list')}
            aria-label="List view"
          >
            <List size={20} />
          </button>
        </div>
        
        <div className="hidden sm:block">
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
          >
            <option value="popularity">Popularity</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name</option>
          </select>
        </div>
        
        <button 
          className="lg:hidden flex items-center text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-md"
          onClick={onToggleSidebar}
        >
          <Filter size={16} className="mr-1" />
          Filters
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;