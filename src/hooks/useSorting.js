import { useState } from 'react';

export const useSorting = () => {
  const [sortOption, setSortOption] = useState('popularity');

  const sortProducts = (products) => {
    const sortedProducts = [...products];
    
    switch(sortOption) {
      case 'price-low':
        return sortedProducts.sort((a, b) => {
          const priceA = a.discountPrice !== null ? a.discountPrice : a.price;
          const priceB = b.discountPrice !== null ? b.discountPrice : b.price;
          return priceA - priceB;
        });
      case 'price-high':
        return sortedProducts.sort((a, b) => {
          const priceA = a.discountPrice !== null ? a.discountPrice : a.price;
          const priceB = b.discountPrice !== null ? b.discountPrice : b.price;
          return priceB - priceA;
        });
      case 'name':
        return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
      case 'popularity':
      default:
        return sortedProducts.sort((a, b) => b.ratingCount - a.ratingCount);
    }
  };

  return {
    sortOption,
    setSortOption,
    sortProducts
  };
};