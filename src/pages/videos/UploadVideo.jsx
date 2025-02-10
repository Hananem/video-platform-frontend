import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uploadVideo } from '../../redux/videoSlice';
import { fetchCategories } from '../../redux/categorySlice';
import { CiVideoOn, CiImageOn } from 'react-icons/ci';
import Select from "react-select";
import { useNavigate } from 'react-router-dom';

const UploadVideo = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { uploading, error } = useSelector((state) => state.videos);
  const categories = useSelector((state) => state.categories.categories);
  const [video, setVideo] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [category, setCategory] = useState('');
  const [privacyStatus, setPrivacyStatus] = useState('public');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [retry, setRetry] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);  // Add state for modal visibility

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleVideoChange = (e) => {
    setVideo(e.target.files[0]);
  };

  const handleThumbnailChange = (e) => {
    setThumbnail(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('video', video);
    formData.append('thumbnail', thumbnail);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('tags', JSON.stringify(tags)); // Ensure array is stringified
    formData.append('category', category);
    formData.append('privacyStatus', privacyStatus);
  
    try {
      const response = await dispatch(uploadVideo(formData)).unwrap();
      
      console.log("Upload successful:", response);
      
     
      navigate(`/videos/${response._id}`);
  
     
      setTitle("");
      setDescription("");
      setTags([]);
      setCategory("");
      setPrivacyStatus("public");
      setVideo(null);
      setThumbnail(null);
      
    } catch (error) {
      console.error("Error uploading video:", error);
    }
  };
  
  

 

  const categoryOptions = categories.map((cat) => ({
    value: cat._id,
    label: (
      <div className="flex items-center gap-2">
        <img src={cat?.image?.url} alt={cat.name} className="w-8 h-8 object-cover rounded" />
        {cat.name}
      </div>
    ),
  }));
  return (
    <div className="p-6 rounded-lg mt-10">
    <h2 className="text-3xl font-semibold text-center mb-6 text-white">Upload Video</h2>
    <div className="text-white mb-4 text-[24px]">
  <p>Please upload only very short videos (less than 1 minute). I am working on uploading long videos soon.</p>

  <p className="text-gray-600 text-[20px]">Allowed formats for thumnail: JPEG, PNG, JPG</p>

</div>

  
    <form onSubmit={handleSubmit} className="space-y-6">
    
      <div className="flex flex-col md:flex-row gap-6 justify-center">
        
        
        <div className="w-full md:w-1/2 flex flex-col items-center gap-4">
          
          {/* Video Upload */}
          <label className="cursor-pointer w-full flex items-center justify-center relative h-64 w-64 bg-transparent border-2 border-white rounded-lg overflow-hidden">
            {video ? (
              <video controls className="absolute inset-0 h-full w-full object-cover">
                <source src={URL.createObjectURL(video)} type="video/mp4" />
              </video>
            ) : (
              <CiVideoOn size={50} className="text-white" />
            )}
            <span className="absolute bottom-2 text-sm text-white bg-black bg-opacity-50 px-2 py-1 rounded">
              {video ? video.name : "Choose Video"}
            </span>
            <input type="file" accept="video/*" onChange={handleVideoChange} className="hidden" />
          </label>
  
          {/* Thumbnail Upload */}
          <label className="cursor-pointer w-full mt-2 flex items-center justify-center relative h-64 w-64 bg-transparent border-2 border-white rounded-lg overflow-hidden">
            {thumbnail ? (
              <img src={URL.createObjectURL(thumbnail)} alt="Thumbnail Preview" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <CiImageOn size={50} className="text-white" />
            )}
            <span className="absolute bottom-2 text-sm text-white bg-black bg-opacity-50 px-2 py-1 rounded">
              {thumbnail ? thumbnail.name : "Choose Thumbnail"}
            </span>
            <input type="file" accept="image/*" onChange={handleThumbnailChange} className="hidden" />
          </label>
        </div>
  
        {/* Form Fields */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 md:gap-16">
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="Title" 
            className="p-3 bg-transparent border-2 border-white rounded-lg text-white w-full" 
            required 
          />
  
          <textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Description" 
            className="p-3 bg-transparent border-2 border-white rounded-lg text-white w-full" 
            required 
          />
  
          <input 
            type="text" 
            value={tags} 
            onChange={(e) => setTags(e.target.value)} 
            placeholder="Tags (comma-separated)" 
            className="p-3 bg-transparent border-2 border-white rounded-lg text-white w-full" 
          />
  
          <Select
            options={categoryOptions}
            value={categoryOptions.find((option) => option.value === category)}
            onChange={(selectedOption) => setCategory(selectedOption.value)}
            className="text-white"
            classNames={{
              control: () => "!bg-primary !border-white !shadow-none",
              menu: () => "!bg-primary",
              option: () => "!bg-primary !text-white !shadow-none",
              singleValue: () => "!text-white",
              placeholder: () => "!text-white",
            }}
            styles={{
              control: (base) => ({ ...base, borderColor: "white", boxShadow: "none" }),
              menu: (base) => ({ ...base, backgroundColor: "var(--tw-bg-primary)" }),
              option: (base) => ({ ...base, backgroundColor: "var(--tw-bg-primary)", color: "white" }),
              singleValue: (base) => ({ ...base, color: "white" }),
              placeholder: (base) => ({ ...base, color: "white" }),
            }}
          />
  
          <select 
            value={privacyStatus} 
            onChange={(e) => setPrivacyStatus(e.target.value)} 
            className="p-3 bg-transparent border-2 border-white rounded-lg text-white w-full"
          >
            <option className="bg-primary" value="public">Public</option>
            <option className="bg-primary" value="private">Private</option>
            <option className="bg-primary" value="follower">Follower</option>
          </select>
        </div>
      </div>
  
      {/* Upload Progress */}
      {uploadProgress > 0 && <div className="text-white">Uploading: {uploadProgress}%</div>}
  
      {/* Upload Button */}
      <div className="flex justify-center mt-6">
        <button type="submit" disabled={uploading} className={`btn btn-primary ${uploading ? "bg-gray-400" : "btn btn-primary"}`}>
          {uploading ? "Uploading..." : "Upload Video"}
        </button>
      </div>
    </form>
  
    {/* Modal */}
    {isModalOpen && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
        <div className="bg-white p-6 rounded-lg">
          <h2 className="text-xl font-semibold">Upload Successful!</h2>
          <p className="mt-4">Your video has been uploaded successfully.</p>
          <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg" onClick={() => setIsModalOpen(false)}>
            Close
          </button>
        </div>
      </div>
    )}
  </div>
  
  

  );
};

export default UploadVideo;



