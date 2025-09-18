import { useState, useMemo } from 'react';

export const useFilters = (products) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedColors, setSelectedColors] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 500]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (selectedCategory && product.category !== selectedCategory) {
        return false;
      }
      
      // Color filter
      if (selectedColors.length > 0 && !selectedColors.some(color => product.colors.includes(color))) {
        return false;
      }
      
      // Price range filter
      if (product.discountPrice !== null) {
        if (product.discountPrice < priceRange[0] || product.discountPrice > priceRange[1]) {
          return false;
        }
      } else {
        if (product.price < priceRange[0] || product.price > priceRange[1]) {
          return false;
        }
      }
      
      return true;
    });
  }, [products, selectedCategory, selectedColors, priceRange]);

  const toggleColor = (color) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter(c => c !== color));
    } else {
      setSelectedColors([...selectedColors, color]);
    }
  };

  const resetFilters = () => {
    setSelectedCategory(null);
    setSelectedColors([]);
    setPriceRange([0, 500]);
  };

  return {
    selectedCategory,
    setSelectedCategory,
    selectedColors,
    toggleColor,
    priceRange,
    setPriceRange,
    filteredProducts,
    resetFilters
  };
};