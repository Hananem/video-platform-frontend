import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addComment } from '../../redux/videoSlice'; 
import { IoMdSend } from "react-icons/io";// Import the thunk

const AddComment = ({ videoId }) => {
  const [comment, setComment] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (comment.trim()) {
      await dispatch(addComment({ videoId, text: comment })); // Dispatch addComment
      setComment(''); // Clear the input
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex items-start justify-between mt-16 border-b">
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Add a comment..."
        className=" w-full  bg-transparent outline-none resize-none"
        rows="3"
      />
      <button
        type="submit"
        className="btn btn-primary"
      >
       <IoMdSend />
      </button>
    </form>
  );
};

export default AddComment;

