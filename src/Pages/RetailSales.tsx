import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAllStampsQuery } from "../Redux/Api/adminApi";

const RetailSales: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const res = useAllStampsQuery();
  const products = res.data?.stamps;
  const filteredProducts = products?.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4">
  {filteredProducts?.map((product) => (
    <div
      key={product._id}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full border border-gray-100"
    >
      {/* Image Container with fixed aspect ratio */}
      <div className="relative pt-[100%] bg-gray-50">
        <img
          src={product?.images[0]?.publicUrl || '/placeholder-image.jpg'}
          alt={product?.name}
          className="absolute top-0 left-0 w-full h-full object-contain p-4"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder-image.jpg';
          }}
        />
      </div>

      {/* Content Container */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Product Name - properly centered and constrained */}
        <div className="flex-grow flex items-center justify-center min-h-[60px]">
          <h3 className="text-lg font-semibold text-gray-800 text-center line-clamp-2">
            {product?.name}
          </h3>
        </div>

        {/* Price and Stock - compact display */}
        <div className="flex justify-between items-center mt-3 mb-4">
          <span className="text-lg font-bold text-blue-600">
            ${product?.price?.toFixed(2)}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full ${
            product?.stock > 0 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {product?.stock > 0 ? 'In Stock' : 'Sold Out'}
          </span>
        </div>

        {/* Details Button */}
        <Link 
          to={`/product/${product?._id}`}
          className="block w-full"
        >
          <button className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            View Details
          </button>
        </Link>
      </div>
    </div>
  ))}
</div>
    </div>
  );
};

export default RetailSales;
