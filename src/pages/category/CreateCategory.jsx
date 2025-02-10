import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createCategory } from "../../redux/categorySlice"; // Adjust the path as needed
import CategorySetting from "../../components/category/CategorySetting";
import { CiImageOn } from "react-icons/ci";

const CreateCategory = () => {
  const [name, setName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null); // For image preview

  const dispatch = useDispatch();
  const { loading, error, successMessage } = useSelector((state) => state.categories);

  // Handle image file selection and preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file)); 
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) {
      alert("Please provide a category name.");
      return;
    }

    dispatch(createCategory({ name, imageFile }));
  };

  return (
    <div>
      <div className="max-w-md mx-auto p-6 bg-primary shadow-md rounded-md border border-white">
        <h2 className="text-lg font-bold mb-4">Create Category</h2>
        <form onSubmit={handleSubmit}>
          {/* Category Name Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Category Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter category name"
              className="w-full bg-transparent px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>

          {/* Image Upload with Preview */}
          <div className="mb-4">
            <label className="cursor-pointer w-full mt-2 flex items-center justify-center relative h-64 w-64 bg-transparent border-2 border-white rounded-lg overflow-hidden">
              {preview ? (
                <img src={preview} alt="Thumbnail Preview" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <CiImageOn size={50} className="text-white" />
              )}
              <span className="absolute bottom-2 text-sm text-white bg-black bg-opacity-50 px-2 py-1 rounded">
                {imageFile ? imageFile.name : "Choose Image"}
              </span>
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          </div>

          {/* Submit Button */}
          <button type="submit" disabled={loading} className="w-full btn btn-primary">
            {loading ? "Creating..." : "Create Category"}
          </button>
        </form>
      </div>

      <CategorySetting />
    </div>
  );
};

export default CreateCategory;
