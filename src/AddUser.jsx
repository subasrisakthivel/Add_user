import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function AddUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    designation: "",
    zone: "",
    ward: "",
    role: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Save
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  // ❌ Cancel / Close
  const handleCancel = () => {
    navigate(-1); // go back
  };

  return (
    <div className=" bg-gray-100 flex justify-center pt-8">
      <section className="relative w-full max-w-md bg-white p-6 rounded shadow">

        {/* Top X button */}
        <button
          type="button"
          onClick={handleCancel}
          className="absolute top-4 right-4 rounded-full border w-8 h-8 flex items-center justify-center hover:bg-gray-200"
        >
          ✕
        </button>

        <h1 className="text-2xl text-center mb-6">Add User</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <label>Name</label>
          <input name="name" value={formData.name} onChange={handleChange} className="border p-2" />

          <label>Phone</label>
          <input name="phone" value={formData.phone} onChange={handleChange} className="border p-2" />

          <label>Email</label>
          <input name="email" value={formData.email} onChange={handleChange} className="border p-2" />

          <label>Designation</label>
          <input name="designation" value={formData.designation} onChange={handleChange} className="border p-2" />

          <label>Zone</label>
          <select name="zone" value={formData.zone} onChange={handleChange} className="border p-2">
            <option value="">Select Zone</option>
            <option value="Zone 1">Zone 1</option>
            <option value="Zone 2">Zone 2</option>
          </select>

          <label>Ward</label>
          <select name="ward" value={formData.ward} onChange={handleChange} className="border p-2">
            <option value="">Select Ward</option>
            <option value="Ward 1">Ward 1</option>
            <option value="Ward 2">Ward 2</option>
          </select>

          <label>Role</label>
          <select name="role" value={formData.role} onChange={handleChange} className="border p-2">
            <option value="">Select Role</option>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
          </select>

          <div className="col-span-2 flex gap-4 pt-4">
            <button type="button" onClick={handleCancel} className="bg-blue-600 text-white px-4 py-2 rounded">
              Cancel
            </button>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
              Save
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

