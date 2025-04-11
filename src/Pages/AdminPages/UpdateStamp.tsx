import axios from "axios";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";

interface StampForm {
  _id?: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  active: boolean;
  images: ({ publicUrl: string; publicId: string }|File)[];
}

const UpdateStamp: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form, setForm] = useState<StampForm>({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    active: true,
    images: [],
  });

  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [existingImages, setExistingImages] = useState<{ publicUrl: string; publicId: string }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [initialFormData, setInitialFormData] = useState<StampForm | null>(null);

  useEffect(() => {
    const fetchStampData = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/admin/getstamp/${id}`, {
          withCredentials: true,
        });
        
        const stamp = res.data.stamp;
        const initialData = {
          name: stamp.name,
          description: stamp.description,
          price: stamp.price,
          stock: stamp.stock,
          active: stamp.active,
          images: stamp.images,
        };
        
        setForm(initialData);
        setInitialFormData(initialData);
        setExistingImages(stamp.images);
        setPreviewImages(stamp.images.map((img: any) => img.publicUrl));
        setIsLoading(false);
      } catch (error) {
        toast.error("Failed to fetch stamp data");
        navigate("/admin/stamps");
      }
    };

    fetchStampData();
  }, [id, navigate]);

  // Check if form data has changed
  const hasFormChanged = () => {
    if (!initialFormData) return false;
    
    return (
      form.name !== initialFormData.name ||
      form.description !== initialFormData.description ||
      form.price !== initialFormData.price ||
      form.stock !== initialFormData.stock ||
      form.active !== initialFormData.active ||
      form.images.some(img => img instanceof File) || // Check if new images were added
      existingImages.length !== initialFormData.images.length // Check if existing images were removed
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "price" || name === "stock" ? Number(value) : value,
    }));
  };

  const handleToggleActive = () => {
    setForm(prev => ({ ...prev, active: !prev.active }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      
      const validFiles = files.filter(file => {
        if (!file.type.startsWith('image/')) {
          toast.error(`File ${file.name} is not an image`);
          return false;
        }
        if (file.size > 5 * 1024 * 1024) {
          toast.error(`File ${file.name} is too large (max 5MB)`);
          return false;
        }
        return true;
      });

      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...validFiles],
      }));

      const newPreviews = validFiles.map(file => URL.createObjectURL(file));
      setPreviewImages(prev => [...prev, ...newPreviews]);
    }
  };

  const removeImage = (index: number, isExisting: boolean) => {
    if (isExisting) {
      // Remove existing image
      setExistingImages(prev => prev.filter((_, i) => i !== index));
    } else {
      // Remove newly uploaded file
      const newFiles = [...form.images];
      const removedFile = newFiles.splice(index - existingImages.length, 1)[0];
      
      if (removedFile instanceof File) {
        URL.revokeObjectURL(previewImages[index]);
      }
      
      setForm(prev => ({ ...prev, images: newFiles }));
      setPreviewImages(prev => prev.filter((_, i) => i !== index));
    }
  };

  function isUploadedImage(
    img: { publicUrl: string; publicId: string } | File
  ): img is { publicUrl: string; publicId: string } {
    return (img as any).publicId !== undefined;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!hasFormChanged()) {
      toast.info("No changes detected");
      return;
    }
    
    if (form.price <= 0) {
      toast.error("Price must be greater than 0");
      return;
    }
    
    if (form.stock < 0) {
      toast.error("Stock cannot be negative");
      return;
    }

    if (previewImages.length > 1) {
      toast.error("only one image is allowed");
      return;
    }
    
    // Check if at least one image remains (either existing or new)
    if (existingImages.length === 0 && form.images.every(img => !(img instanceof File))) {
      toast.error("Please upload at least one image");
      return;
    }

    try {
      const formData = new FormData();
      
      // Only append changed fields
      if (form.name !== initialFormData?.name) formData.append("name", form.name);
      if (form.description !== initialFormData?.description) formData.append("description", form.description);
      if (form.price !== initialFormData?.price) formData.append("price", form.price.toString());
      if (form.stock !== initialFormData?.stock) formData.append("stock", form.stock.toString());
      if (form.active !== initialFormData?.active) formData.append("active", form.active.toString());
      
      // Handle images - only send new files that were added
      const newImageFiles = form.images.filter(img => img instanceof File) as File[];
      newImageFiles.forEach(file => {
        formData.append("newImages", file);
      });

      // Calculate which existing images were removed
      const initialImageIds =initialFormData?.images?.flatMap((img) =>isUploadedImage(img) ? [img.publicId] : []) || [];

      const removedImageIds = initialImageIds.filter(id => 
        !existingImages.some(img => img.publicId === id)
      );

      

      // Only send removed image IDs to backend
      if (removedImageIds.length > 0) {
        formData.append("removedImages", JSON.stringify(removedImageIds));
      }

      // Debug log
      console.log("FormData contents:");
      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      const res = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/v1/admin/updateStamp/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      
      toast.success("Stamp updated successfully!");
      navigate("/admin/stamps");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update stamp");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Update Stamp</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
      <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Stamp Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
              Price ($)
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              value={form.price === 0 ? "" : form.price}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">
              Stock Quantity
            </label>
            <input
              id="stock"
              name="stock"
              type="number"
              min="0"
              value={form.stock === 0 ? "" : form.stock}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
        </div>

        <div className="flex items-center">
          <span className="text-sm font-medium text-gray-700 mr-3">Status:</span>
          <button
            type="button"
            onClick={handleToggleActive}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
              form.active ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block w-4 h-4 transform transition-transform rounded-full bg-white ${
                form.active ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className="ml-2 text-sm text-gray-600">
            {form.active ? 'Active' : 'Inactive'}
          </span>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Images</label>
          <input
            id="file-upload"
            name="images"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            multiple
            className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-md file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-blue-700
              hover:file:bg-blue-100"
          />
          <p className="mt-1 text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
        </div>

        {(existingImages.length > 0 || previewImages.length > 0) && (
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Current Images</h3>
            <div className="flex flex-wrap gap-4">
              {existingImages.map((img, index) => (
                <div key={`existing-${index}`} className="relative group">
                  <img
                    src={img.publicUrl}
                    alt={`Existing ${index}`}
                    className="h-24 w-24 object-cover rounded-md border"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index, true)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    X
                  </button>
                </div>
              ))}
              {previewImages.slice(existingImages.length).map((preview, index) => (
                <div key={`new-${index}`} className="relative group">
                  <img
                    src={preview}
                    alt={`New ${index}`}
                    className="h-24 w-24 object-cover rounded-md border"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index + existingImages.length, false)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate("/admin/stamps")}
            className="px-6 py-3 bg-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Update Stamp
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateStamp;
