import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-60 bg-white shadow-md p-5">
      <ul className="space-y-4 font-semibold">
        <li>
          <Link to="/" className="hover:text-blue-500">Home</Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-blue-500">About</Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-blue-500">Contact</Link>
        </li>
      </ul>
    </div>
  );
}
export default Sidebar;
