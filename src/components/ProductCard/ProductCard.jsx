import { Heart, BarChart3 } from 'lucide-react';
import Badge from '../Badge/Badge';
import Rating from '../Rating/Rating';

const ProductCard = ({ product, selectedColor, onColorSelect }) => {
  const displayPrice = product.discountPrice !== null ? product.discountPrice : product.price;
  const originalPrice = product.discountPrice !== null ? product.price : null;

  return (
    <div className="bg-white rounded-lg shadow-card overflow-hidden transition-shadow hover:shadow-card-hover">
      <div className="relative">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        {product.isHot && (
          <div className="absolute top-2 left-2">
            <Badge type="hot">HOT</Badge>
          </div>
        )}
        <div className="absolute top-2 right-2 flex flex-col space-y-2">
          <button className="p-1 bg-white rounded-full shadow-md hover:bg-gray-100">
            <Heart size={16} />
          </button>
          <button className="p-1 bg-white rounded-full shadow-md hover:bg-gray-100">
            <BarChart3 size={16} />
          </button>
        </div>
        
        {/* Color selector */}
        <div className="absolute bottom-2 left-2 right-2 flex justify-center space-x-1">
          {product.colors.map((color, index) => (
            <button
              key={index}
              className={`w-4 h-4 rounded-full border ${
                selectedColor === color ? 'border-gray-800 ring-2 ring-offset-1 ring-gray-300' : 'border-gray-300'
              }`}
              style={{ backgroundColor: color }}
              onClick={() => onColorSelect(product.id, color)}
              aria-label={`Select color ${color}`}
            />
          ))}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900 truncate">{product.name}</h3>
        
        <div className="mt-1 flex items-center">
          <div className="flex items-center">
            <Rating value={product.ratingValue} count={product.ratingCount} size={14} />
          </div>
        </div>
        
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center">
            <p className="text-lg font-semibold text-gray-900">${displayPrice.toFixed(2)}</p>
            {originalPrice && (
              <p className="ml-2 text-sm text-gray-500 line-through">${originalPrice.toFixed(2)}</p>
            )}
          </div>
          
          {product.discountPercent && (
            <Badge type="sale">-{product.discountPercent}%</Badge>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;