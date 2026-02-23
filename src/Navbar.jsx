import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">Admin Dashboard</h1>
      <lable className="hover:text-blue-500">Search</lable>
      <input type="text" border p-2 />
      

      <button
        onClick={() => navigate("/add-user")}
        className="bg-blue-600 px-4 py-2 rounded"
      >
        ADD USER
      </button>
    </div>
  );
}

export default Navbar;
