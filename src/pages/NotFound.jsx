import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-4xl font-bold text-red-600">404 - Page Not Found</h1>
      <p className="text-lg text-gray-600 mt-2">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="btn btn-primary mt-4">
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
