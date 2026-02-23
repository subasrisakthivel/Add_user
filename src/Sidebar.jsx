import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { MdOutlineRoundaboutRight } from "react-icons/md";
import { GrServices } from "react-icons/gr";
import { IoMdContact } from "react-icons/io";

function Sidebar() {
  return (
    <div className="bg-slate-600 text-white w-90 min-h-screen p-6">
      <ul className="flex flex-col gap-6">
        <li className="flexitems-center gap-2"><Link to="/" className="hover:text-green-500 "><FaHome/>Home</Link></li>
        <li><Link to="/about" className="hover:text-green-500"><MdOutlineRoundaboutRight />About</Link></li>
        <li><Link to="/services" className="hover:text-green-500"><GrServices />Services</Link></li>
        <li><Link to="/contact" className="hover:text-green-500"><IoMdContact />Contact</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;
