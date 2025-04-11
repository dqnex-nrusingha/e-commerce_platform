import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSingleStampsQuery } from "../Redux/Api/adminApi";
import { FiShoppingCart, FiTag, FiPackage, FiDollarSign, FiChevronLeft } from "react-icons/fi";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError } = useSingleStampsQuery(id || "");
  const stamp = data?.stamp;
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);

  if (isLoading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  if (isError || !stamp) return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
      <div className="bg-red-100 p-4 rounded-full mb-4">
        <FiPackage className="text-red-500 text-3xl" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Stamp Not Found</h2>
      <p className="text-gray-600 mb-6">The stamp you're looking for doesn't exist or may have been removed.</p>
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
      >
        <FiChevronLeft className="mr-1" /> Back to stamps
      </button>
    </div>
  );

  const handleAddToCart = () => {
    toast.success(`${stamp.name} added to cart!`, {
      position: "bottom-right",
      autoClose: 3000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      className: "bg-green-100 text-green-800",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <ToastContainer />
      
      <div className="max-w-6xl mx-auto">
        {/* Back button */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <FiChevronLeft className="mr-1" /> Back to collection
        </button>

        {/* Main product card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="flex flex-col md:flex-row">
            {/* Image gallery */}
            <div className="md:w-1/2 p-6 bg-gray-50 flex flex-col items-center">
              <div className="relative w-full h-96 mb-4 rounded-xl overflow-hidden">
                <img 
                  src={stamp.images[selectedImage].publicUrl} 
                  alt={stamp.name}
                  className="w-full h-full object-contain transition-opacity duration-300"
                />
              </div>
              
              {stamp.images.length > 1 && (
                <div className="flex space-x-3 mt-4">
                  {stamp.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === index ? 'border-blue-500' : 'border-transparent'}`}
                    >
                      <img 
                        src={img.publicUrl} 
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product details */}
            <div className="md:w-1/2 p-8 flex flex-col">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{stamp.name}</h1>
                <div className="flex items-center text-gray-500 mb-6">
                  <FiTag className="mr-2 text-blue-500" /> 
                  <span>Collectible Stamp</span>
                </div>

                <p className="text-gray-700 mb-8 leading-relaxed">{stamp.description}</p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-blue-50 p-4 rounded-xl">
                    <div className="flex items-center text-blue-600 mb-2">
                      <FiDollarSign className="mr-2" /> 
                      <span className="font-medium">Price</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">${stamp.price.toFixed(2)}</p>
                  </div>
                  <div className={`p-4 rounded-xl ${stamp.stock > 0 ? 'bg-green-50' : 'bg-red-50'}`}>
                    <div className="flex items-center mb-2">
                      <FiPackage className={`mr-2 ${stamp.stock > 0 ? 'text-green-600' : 'text-red-600'}`} /> 
                      <span className={`font-medium ${stamp.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        Stock
                      </span>
                    </div>
                    <p className={`text-2xl font-bold ${stamp.stock > 0 ? 'text-gray-900' : 'text-red-600'}`}>
                      {stamp.stock > 0 ? `${stamp.stock} available` : 'Out of stock'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  disabled={stamp.stock <= 0}
                  className={`flex-1 py-3 rounded-xl font-semibold flex items-center justify-center transition-all
                    ${stamp.stock > 0 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg hover:shadow-xl' 
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                >
                  <FiShoppingCart className="mr-2" />
                  Add to Cart
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate("/cart")}
                  className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold flex items-center justify-center transition-colors"
                >
                  View Cart
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Additional images section */}
        {stamp.images.length > 1 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">More Images</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {stamp.images.map((img, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ y: -5 }}
                  className="overflow-hidden rounded-xl shadow-md bg-white cursor-pointer"
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={img.publicUrl}
                    alt={`${stamp.name} - ${index + 1}`}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;