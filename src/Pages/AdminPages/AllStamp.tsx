import { Link } from "react-router-dom";
import { useAllStampsQuery, useDeleteStampMutation } from "../../Redux/Api/adminApi";
import { FiImage, FiEdit2, FiTrash2, FiToggleLeft, FiToggleRight } from 'react-icons/fi';

const AllStamp = () => {
  const res = useAllStampsQuery();
  const [deleteStamp,{data,isLoading}] = useDeleteStampMutation();
  console.log(data,isLoading)
  const stamps = res.data?.stamps;
  console.log(stamps)
  return (
    <div className="w-[100%] overflow-x-auto border border-gray-200 rounded-lg shadow-sm mt-16">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Image
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Description
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Price
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Stock
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {stamps?.map((stamp) => (
            <tr key={stamp._id} className="hover:bg-gray-50 transition-colors">
              {/* Image */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  {stamp.images?.[0]?.publicUrl ? (
                    <img
                      className="h-10 w-10 rounded-full object-cover"
                      src={stamp.images[0].publicUrl}
                      alt={stamp.name}
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <FiImage className="text-gray-400" />
                    </div>
                  )}
                </div>
              </td>

              {/* Name */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">
                  {stamp.name}
                </div>
              </td>

              {/* Description */}
              <td className="px-6 py-4 max-w-xs">
                <div className="text-sm text-gray-500 line-clamp-2">
                  {stamp.description}
                </div>
              </td>

              {/* Price */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-semibold text-gray-900">
                  ${stamp.price.toFixed(2)}
                </div>
              </td>

              {/* Stock */}
              <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    stamp.stock > 0
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {stamp.stock} {stamp.stock === 1 ? 'item' : 'items'}
                </span>
              </td>

              {/* Status */}
              <td className="px-6 py-4 whitespace-nowrap">
                <button
                  className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                    stamp.active
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                  onClick={() => {
                    // Implementation to toggle status would go here
                    console.log('Toggle status for:', stamp._id);
                  }}
                >
                  {stamp.active ? (
                    <FiToggleRight className="h-5 w-5 text-green-600" />
                  ) : (
                    <FiToggleLeft className="h-5 w-5 text-red-600" />
                  )}
                  {stamp.active ? 'Active' : 'Inactive'}
                </button>
              </td>

              {/* Actions */}
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex space-x-3">
                  <Link to={`${stamp._id}`} className="text-blue-600 hover:text-blue-900 p-1 rounded-md hover:bg-blue-50 transition-colors">
                    <FiEdit2 className="h-5 w-5" />
                  </Link>
                  <button className={`${stamp?.active ? 'text-gray-600 hover:text-gray-900' : 'text-red-600 hover:text-red-900'} p-1 rounded-md hover:bg-red-50 transition-colors`} disabled={stamp?.active} onClick={()=>{deleteStamp(stamp._id)}}>
                    <FiTrash2 className="h-5 w-5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllStamp;