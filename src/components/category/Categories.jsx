import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../redux/categorySlice";
import { Link } from "react-router-dom";

function Categories() {
  const dispatch = useDispatch();
  const { categories, loading } = useSelector((state) => state.categories);
  const [display, setDisplay] = useState(true);
  const [width, setWidth] = useState(800);
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleResize = () => {
    if (window.innerWidth > 1600) {
      setWidth(1200);
    } else if (window.innerWidth > 1200) {
      setWidth(1000);
    } else if (window.innerWidth > 1000) {
      setWidth(900);
    } else if (window.innerWidth > 800) {
      setWidth(600);
    } else {
      setWidth(360);
    }
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const calculateTotalWidth = () => {
    if (!sliderRef.current) return 0;
    const childWidths = Array.from(sliderRef.current.children).map(
      (child) => child.offsetWidth + 16 
    );
    return childWidths.reduce((acc, width) => acc + width, 0);
  };

  const nextSlide = () => {
    const totalWidth = calculateTotalWidth();
    const visibleWidth = width;

    const remainingWidth = totalWidth - currentIndex - visibleWidth;
    if (remainingWidth > 0) {
      const nextIndex = currentIndex + visibleWidth / 2;
      setCurrentIndex(Math.min(nextIndex, totalWidth - visibleWidth));
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - width / 2;
      setCurrentIndex(Math.max(prevIndex, 0));
    }
  };

  return (
    <div className=" relative">

      <div
        className={`mx-auto overflow-hidden relative ${
          display ? "block" : "hidden"
        }`}
        style={{
          maxWidth: `${width}px`,
        }}
      >
       <div
  ref={sliderRef}
  className="flex gap-x-4  transition-transform duration-500 ease-in-out"
  style={{
    transform: `translateX(-${currentIndex}px)`,
    flexWrap: "nowrap",
    whiteSpace: "nowrap",
    minWidth: "100px", 
  }}
>
{categories.map((category) => (
  <Link
    to={`/category/${category._id}`} 
    key={category._id}
    className="bg-deepPurple shadow-md rounded-full p-2 cursor-pointer flex-shrink-0 flex items-center justify-center gap-4"
  >
    <p className="font-sm">{category.name}</p>
    <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center">
      <img src={category.image.url} alt={category.name} className="w-full h-full object-cover" />
    </div>
  </Link>
))}
</div>

        
      </div>
      <button
          onClick={prevSlide}
          disabled={currentIndex === 0}
          className={`absolute left-2 top-1/2 transform -translate-y-1/2 bg-black text-white p-2 rounded ${
            currentIndex === 0 ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
           &lt;
        </button>
        <button
          onClick={nextSlide}
          disabled={currentIndex >= calculateTotalWidth() - width}
          className={`absolute right-2 top-1/2 transform -translate-y-1/2 bg-black  text-white p-2 rounded ${
            currentIndex >= calculateTotalWidth() - width
              ? "opacity-50 cursor-not-allowed"
              : ""
          }`}
        >
          &gt;
        </button>
    </div>
  );
}

export default Categories;





