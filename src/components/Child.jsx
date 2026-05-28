import React, { useState } from "react";

const Child = ({ sendEmployee }) => {
  const [name, setName] = useState("");

  const handleAdd = () => {
    if (name.trim() === "") {
      alert("Please Enter Employee Name");
      return;
    }

    sendEmployee(name);
    setName("");
  };

  return (
    <div className="flex justify-center gap-3">
      <input
        type="text"
        placeholder="Enter Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        onClick={handleAdd}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition duration-300"
      >
        Add
      </button>
    </div>
  );
};

export default Child;