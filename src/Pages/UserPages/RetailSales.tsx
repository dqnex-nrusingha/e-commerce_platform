// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { useAllStampsQuery } from "../Redux/Api/adminApi";

// const RetailSales: React.FC = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const res = useAllStampsQuery();
//   const products = res.data?.stamps;
//   const filteredProducts = products?.filter((product) =>
//     product.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-gray-100 p-4">
//       <div className="max-w-2xl mx-auto mb-6">
//         <input
//           type="text"
//           placeholder="Search products..."
//           className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4">
//   {filteredProducts?.map((product) => (
//     <div
//       key={product._id}
//       className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full border border-gray-100"
//     >
//       {/* Image Container with fixed aspect ratio */}
//       <div className="relative pt-[100%] bg-gray-50">
//         <img
//           src={product?.images[0]?.publicUrl || '/placeholder-image.jpg'}
//           alt={product?.name}
//           className="absolute top-0 left-0 w-full h-full object-contain p-4"
//           onError={(e) => {
//             (e.target as HTMLImageElement).src = '/placeholder-image.jpg';
//           }}
//         />
//       </div>

//       {/* Content Container */}
//       <div className="p-4 flex flex-col flex-grow">
//         {/* Product Name - properly centered and constrained */}
//         <div className="flex-grow flex items-center justify-center min-h-[60px]">
//           <h3 className="text-lg font-semibold text-gray-800 text-center line-clamp-2">
//             {product?.name}
//           </h3>
//         </div>

//         {/* Price and Stock - compact display */}
//         <div className="flex justify-between items-center mt-3 mb-4">
//           <span className="text-lg font-bold text-blue-600">
//             ${product?.price?.toFixed(2)}
//           </span>
//           <span className={`text-xs px-2 py-1 rounded-full ${
//             product?.stock > 0 
//               ? 'bg-green-100 text-green-800' 
//               : 'bg-red-100 text-red-800'
//           }`}>
//             {product?.stock > 0 ? 'In Stock' : 'Sold Out'}
//           </span>
//         </div>

//         {/* Details Button */}
//         <Link 
//           to={`/product/${product?._id}`}
//           className="block w-full"
//         >
//           <button className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
//             View Details
//           </button>
//         </Link>
//       </div>
//     </div>
//   ))}
// </div>
//     </div>
//   );
// };

// export default RetailSales;


import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useUserAllStampsQuery } from "../../Redux/Api/userApi";

const RetailSales: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const res = useUserAllStampsQuery();
  const products = res.data?.stamps;

  
  // Extract unique categories from products and add additional options
  const baseCategories = [
    "All",
    "Russia 1858-1918",
    "Russia 1919-1941",
    "Russia 1941-2000",
    "Russia Airmails",
    "Russia Semi-postal",
  ];
  const productCategories = products?.map(product => product.categories) || [];
  const categories = [...new Set([...baseCategories, ...productCategories])];
  
  const filteredProducts = products?.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.categories === selectedCategory || (selectedCategory.startsWith("Option") && product.categories === "Special");
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto mb-6 flex gap-2">
        {/* Category Dropdown */}
        <div className="relative flex-shrink-0 w-1/3"> {/* Added fixed width */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="appearance-none w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
            </svg>
          </div>
        </div>
        
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search products..."
          className="flex-grow p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Rest of your component remains the same */}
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