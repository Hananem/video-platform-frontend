import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Moment from 'react-moment';

// Redux actions
import { 
  getVideoById, 
  updateComment, 
  deleteComment, 
  addReply, 
  toggleLikeComment, 
  watchVideo, 
  toggleReaction, 
  getVideosByTag 
} from '../../redux/videoSlice';
import { toggleSaveVideo } from '../../redux/authSlice';
import { fetchUserProfile } from '../../redux/profileSlice';

// Components
import AddComment from '../../components/comment/AddComment';
import SuggestedVideos from '../../components/videos/SuggestedVideos';

// Icons
import { BookmarkSimple } from 'phosphor-react';
import { FaHeart, FaLaughSquint, FaRegLaughSquint, FaComment, FaBookmark, FaLock, FaGlobe, FaUsers } from "react-icons/fa";
import { FaRegFaceSadTear, FaRegHeart } from "react-icons/fa6";
import { ImAngry, ImAngry2 } from "react-icons/im";
import { AiOutlineLike, AiFillLike } from "react-icons/ai";
import { IoEyeSharp } from "react-icons/io5";
import { GoHeartFill, GoHeart } from "react-icons/go";
import { CiCalendarDate } from "react-icons/ci";

const VideoDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentVideo, loading, error } = useSelector((state) => state.videos);
  const reactions = currentVideo?.reactions;
  const user = useSelector((state) => state.auth?.user?.user);
  const userId = user ? user._id : '';
  const savedVideos = user?.savedVideos || [];
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const userReaction = reactions?.find((reaction) => reaction.userId === userId);
  const userReactionType = userReaction ? userReaction.type : null;

  // State for handling comments and replies
  const [replyText, setReplyText] = useState('');
  const [activeCommentId, setActiveCommentId] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editCommentText, setEditCommentText] = useState('');
  const [editCommentId, setEditCommentId] = useState(null);

  // Check if the current video is saved
  const isSaved = savedVideos?.includes(id);

  const ReactionIcons = {
    like: { default: <AiOutlineLike size={24} />, active: <AiFillLike size={24} color="blue" /> },
    love: { default: <FaRegHeart size={24} />, active: <FaHeart size={24} color="red" /> },
    haha: { default: <FaRegLaughSquint size={24} />, active: <FaLaughSquint size={24} color="yellow" /> },
    angry: { default: <ImAngry size={24} />, active: <ImAngry2 size={24} color="orange" /> },
    sad: { default: <FaRegFaceSadTear size={24} />, active: <FaRegFaceSadTear size={24} color="orange" /> },
  };

  const PrivacyStatusIcon = ({ privacyStatus }) => {
    // Return the correct icon based on privacy status
    if (privacyStatus === 'private') {
      return <FaLock title="Private" />; // Lock icon for private
    } else if (privacyStatus === 'public') {
      return <FaGlobe title="Public" />; // Globe icon for public
    } else if (privacyStatus === 'follower') {
      return <FaUsers title="Follower" />; // Users icon for followers
    }
    return null; // Default if no known status
  };

  // Functions
  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const openEditModal = (commentId, text) => {
    setEditCommentId(commentId);
    setEditCommentText(text);
    setIsEditModalOpen(true);
  };

  const handleUpdateComment = async () => {
    if (editCommentText.trim()) {
      await dispatch(updateComment({ commentId: editCommentId, text: editCommentText }));
      setIsEditModalOpen(false);
    }
  };

  const handleLikeToggle = (commentId) => {
    dispatch(toggleLikeComment(commentId));
  };

  const handleReplySubmit = async (commentId) => {
    if (replyText.trim()) {
      await dispatch(addReply({ commentId, text: replyText }));
      setReplyText('');
      setActiveCommentId(null);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      await dispatch(deleteComment(commentId));
    }
  };

  const handleSaveToggle = () => {
    if (!userId) {
      openLoginModal();
    } else {
      dispatch(toggleSaveVideo(id));
    }
  };

  const handleReactionToggle = (type) => {
    if (!userId) {
      openLoginModal();
    } else {
      dispatch(toggleReaction({ videoId: id, type }));
    }
  };

  const handleTagClick = (tag) => {
    dispatch(getVideosByTag(tag));
    navigate(`/videos/tag/${tag}`);
  };

  // Effects
  useEffect(() => {
    dispatch(getVideoById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchUserProfile(user.id));
    }
  }, [dispatch, user?.id]);

  return (
    <div className="flex flex-col md:flex-row gap-4 mx-auto px-4 py-6">
      {/* Main Content */}
      <div className="w-full md:w-[65%] mx-auto px-4 py-6">
        {error && <p className="text-center text-red-500 font-medium">{error.message || 'An error occurred.'}</p>}

        {/* Video Details */}
        {currentVideo && (
          <div className="mb-6">
            <video onPlay={() => dispatch(watchVideo(id))} controls className="w-full h-[500px] rounded-md">
              <source src={currentVideo.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-center md:justify-between">
              <div className="flex items-center gap-2">
                <Link to={`/profile/${currentVideo?.user?._id}`}>
                  <img
                    src={currentVideo?.user?.profilePhoto?.url}
                    alt="Uploader"
                    className="w-10 h-10 rounded-full cursor-pointer"
                  />
                </Link>
                <div>
                  <Link to={`/profile/${currentVideo?.user?._id}`}>
                    <h4>{currentVideo?.user?.username}</h4>
                  </Link>
                  <p className="text-sm text-gray-200">{currentVideo?.user.followers?.length || 0} Followers</p>
                </div>
              </div>

              <div className="flex items-center gap-x-3">
                <button
                  onClick={handleSaveToggle}
                  className="flex items-center text-white space-x-2 px-4 py-2 mt-4 border rounded"
                >
                  {isSaved ? <FaBookmark size={15} color="white" /> : <BookmarkSimple size={22} color="white" />}
                  <span className="text-white font-medium">{isSaved ? 'Unsave' : 'Save'}</span>
                </button>

                {/* Reactions */}
                <div className="flex space-x-4 mt-4">
                  {['like', 'love', 'haha', 'angry', 'sad'].map((type) => (
                    <button key={type} onClick={() => handleReactionToggle(type)} className="flex items-center justify-center">
                      {userReactionType === type ? ReactionIcons[type].active : ReactionIcons[type].default}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Display Tags */}
            <div className="mt-4">
              {currentVideo?.tags && currentVideo?.tags?.length > 0 && (
                <div className="flex flex-wrap space-x-2 mt-2">
                  {currentVideo?.tags.map((tag, index) => (
                    <span
                      key={index}
                      onClick={() => handleTagClick(tag)}
                      className="px-3 py-1 text-sm text-gray-400 cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row items-center justify-center md:justify-between">
          <div className="mb-4 w-full md:w-[66%]">
            <h2 className="text-xl font-bold">{currentVideo?.title}</h2>
            <p className="mt-2">{currentVideo?.description}</p>
          </div>

          <div className="text-md text-gray-400 mt-8 w-full md:w-[19%]">
            <span className="flex items-center gap-x-2">
              <FaHeart /> <p>{currentVideo?.reactions ? currentVideo?.reactions?.length : 0} reactions</p>
            </span>
            <span className="flex items-center gap-x-2">
              <FaComment /> <p>{currentVideo?.comments ? currentVideo?.comments?.length : 0} comments</p>
            </span>
            <span className="flex items-center gap-x-2">
              <IoEyeSharp /> <p>{currentVideo?.views} views</p>
            </span>
            <span className="flex items-center gap-x-2">
              <CiCalendarDate /> <p><Moment format="YYYY-MM-DD">{currentVideo?.createdAt}</Moment></p>
            </span>
           
            <div className="flex items-center gap-x-2">
        <p>Audience: </p>
        <PrivacyStatusIcon privacyStatus={currentVideo?.privacyStatus} />
      </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-8">
          <img
            src={currentVideo?.category?.image?.url}
            alt={currentVideo?.category?.name}
            className="w-[32px] h-[32px] object-cover rounded-full"
          />
          <p className="mt-2">{currentVideo?.category?.name}</p>
        </div>

        <AddComment videoId={id} />

        {/* Comments Section */}
        {currentVideo?.comments?.map((comment) => (
          <div key={comment?._id} className="p-3 mb-10">
            <div>
              <div className="flex flex-col">
                <div className="flex items-start gap-x-2">
                  <img
                    src={comment?.userId?.profilePhoto?.url}
                    alt="Comment User"
                    className="w-12 h-12 rounded-full"
                  />
                  <p className="font-semibold text-[22px]">{comment?.userId?.username}</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <p className="mt-3">{comment?.text}</p>
                  <p className="text-gray-500 text-[14px]">
                    <Moment fromNow>{comment?.userId?.createdAt}</Moment>
                  </p>
                </div>

                <button onClick={() => handleLikeToggle(comment._id)} className="flex gap-2 items-center">
                  {comment.likes.includes(userId) ? (
                    <GoHeartFill style={{ color: 'rgba(238, 9, 9, 0.99)' }} />
                  ) : (
                    <GoHeart />
                  )}
                  <p style={{ color: 'rgba(238, 9, 9, 0.99)' }}>{comment.likes.length}</p>
                </button>
              </div>

              <div>
                <div className="flex space-x-2 mt-2">
                  {comment.userId._id === userId && (
                    <>
                      <button
                        onClick={() => openEditModal(comment?._id, comment?.text)}
                        className="text-gray-200 hover:underline text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteComment(comment?._id)}
                        className="text-gray-500 hover:underline text-sm"
                      >
                        Delete
                      </button>
                    </>
                  )}

                  <button
                    onClick={() => setActiveCommentId(activeCommentId === comment._id ? null : comment._id)}
                    className="text-gray-200 hover:underline text-sm"
                  >
                    Reply
                  </button>
                </div>

                {/* Reply Input */}
                {activeCommentId === comment._id && (
                  <div className="mt-2">
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Write your reply..."
                      className="border p-2 w-[300px] rounded bg-transparent"
                    />
                    <div className="flex space-x-2 mt-2">
                      <button onClick={() => handleReplySubmit(comment._id)} className="btn btn-primary">
                        Submit
                      </button>
                      <button
                        onClick={() => setActiveCommentId(null)}
                        className="bg-gray-300 text-black px-4 py-1 rounded"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Replies Section */}
                {comment?.replies?.length > 0 && (
                  <div className="ml-12 mt-2">
                    {comment.replies.map((reply) => (
                      <div key={reply._id} className="mb-2">
                        <div className="flex items-start gap-2 mb-2">
                          <img
                            src={reply?.userId?.profilePhoto?.url}
                            alt="Reply User"
                            className="w-6 h-6 rounded-full"
                          />
                          {reply?.userId?.username}
                        </div>
                        <p>{reply?.text}</p>

                        {reply?.userId?._id === userId && (
                          <div className="flex space-x-2 ml-4">
                            <button
                              onClick={() => openEditModal(reply?._id, reply?.text)}
                              className="text-gray-200 hover:underline text-sm"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteComment(reply?._id)}
                              className="text-gray-500 hover:underline text-sm"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Login Modal */}
        {isLoginModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-gray-700 bg-opacity-50 z-20">
            <div className="bg-deepPurple p-6 rounded-md shadow-md w-96">
              <h3 className="text-lg font-bold mb-4">Please Log In</h3>
              <p className="text-sm text-gray-300 mb-4">You need to log in to perform this action.</p>
              <div className="flex justify-between gap-4">
                <button onClick={closeLoginModal} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md">
                  Close
                </button>
                <button onClick={() => navigate('/login')} className="px-4 py-2 bg-blue-500 text-white rounded-md">
                  Log In
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Comment Modal */}
        {isEditModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-gray-700 bg-opacity-50 z-20">
            <div className="bg-deepPurple p-6 rounded-md shadow-md w-96">
              <h3 className="text-lg font-bold mb-4">Edit Comment</h3>
              <textarea
                value={editCommentText}
                onChange={(e) => setEditCommentText(e.target.value)}
                className="w-full p-2 border rounded-md focus:outline-none focus:ring bg-transparent"
                rows="4"
              />
              <div className="flex justify-end gap-4 mt-4">
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button onClick={handleUpdateComment} className="btn btn-primary">
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Videos */}
      <div className="w-full md:w-[30%] mt-4 mb-12 bg-red">
        <SuggestedVideos />
      </div>
    </div>
  );
};

export default VideoDetails;
