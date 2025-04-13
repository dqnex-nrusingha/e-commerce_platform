import { Link } from "react-router-dom";
import {
  useAllStampsQuery,
  useDeleteStampMutation,
} from "../../Redux/Api/adminApi";
import {
  FiImage,
  FiEdit2,
  FiTrash2,
  FiToggleLeft,
  FiToggleRight,
} from "react-icons/fi";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import FullscreenLoader from "../../Components/Loader/FullscreenLoader";

const AllStamp = () => {
  const {data:data1,isLoading:load} = useAllStampsQuery();
  const [stamps,setStamps] = useState<Stamp[]>();
  const [deleteStamp,{isLoading}] = useDeleteStampMutation();

  useEffect(()=>{
    if(data1){
      setStamps(data1.stamps);
    }
  },[data1?.stamps])

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString(); // You can customize format if needed
  };

  return (
    <div className="w-full overflow-x-auto border border-gray-200 rounded-lg shadow-sm mt-16">
      {(isLoading || load) && <FullscreenLoader/>}
      <table className="min-w-full divide-y divide-gray-200 text-sm md:text-base">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
              Image
            </th>
            <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
              Description
            </th>
            <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
              Price
            </th>
            <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
              Stock
            </th>
            <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
              Created
            </th>
            <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
              Updated
            </th>
            <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {stamps?.map((stamp) => (
            <tr
              key={stamp._id}
              className="hover:bg-gray-50 transition-colors"
            >
              {/* Image */}
              <td className="px-4 py-3 whitespace-nowrap">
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
              </td>

              {/* Name */}
              <td className="px-4 py-3 whitespace-nowrap font-medium">
                {stamp.name.length > 10 ? stamp.name.substring(0,9)+"..." : stamp.name}
              </td>

              {/* Description */}
              <td className="px-4 py-3 max-w-xs line-clamp-2 text-gray-500">
              {stamp.description.length > 10 ? stamp.description.substring(0,9)+"..." : stamp.description}
              </td>

              {/* Price */}
              <td className="px-4 py-3 font-semibold text-gray-900">
                ${stamp.price.toFixed(2)}
              </td>

              {/* Stock */}
              <td className="px-4 py-3 whitespace-nowrap">
                <span
                  className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    stamp.stock > 0
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {stamp.stock} {stamp.stock === 1 ? "item" : "items"}
                </span>
              </td>

              {/* Status */}
              <td className="px-4 py-3 whitespace-nowrap">
                <button
                  className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                    stamp.active
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                  onClick={() => {
                    console.log("Toggle status for:", stamp._id);
                  }}
                >
                  {stamp.active ? (
                    <FiToggleRight className="h-5 w-5 text-green-600" />
                  ) : (
                    <FiToggleLeft className="h-5 w-5 text-red-600" />
                  )}
                  {stamp.active ? "Active" : "Inactive"}
                </button>
              </td>

              {/* Created Date */}
              <td className="px-4 py-3 whitespace-nowrap text-gray-500">
                {formatDate(stamp.createdAt as string)}
              </td>

              {/* Updated Date */}
              <td className="px-4 py-3 whitespace-nowrap text-gray-500">
                {formatDate(stamp.updatedAt as string)}
              </td>

              {/* Actions */}
              <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex space-x-3">
                  <Link
                    to={`${stamp._id}`}
                    className="text-blue-600 hover:text-blue-900 p-1 rounded-md hover:bg-blue-50 transition-colors"
                  >
                    <FiEdit2 className="h-5 w-5" />
                  </Link>
                  <button
                    className={`${
                      stamp?.active
                        ? "text-gray-600 hover:text-gray-900"
                        : "text-red-600 hover:text-red-900"
                    } p-1 rounded-md hover:bg-red-50 transition-colors`}
                    disabled={stamp?.active}
                    onClick={async () => {
                      try {
                        const result = await deleteStamp(stamp._id).unwrap();
                        if(result?.stamps) {
                          setStamps(result.stamps);
                        }
                        if(result?.message) {
                          toast.success(result.message);
                        }
                      } catch (error) {
                        toast.error("Failed to delete stamp");
                      }
                    }}
                    
                  >
                    <FiTrash2 className="h-5 w-5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Note */}
      <p className="text-xs text-gray-400 p-3 md:hidden">
        Scroll sideways to view full table on mobile →
      </p>
    </div>
  );
};

export default AllStamp;
