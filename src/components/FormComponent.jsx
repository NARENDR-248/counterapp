import React, { useState } from "react";

const FormComponent = () => {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
  
    if (name === "") {
      alert("Please enter your name");
    } else {
      alert(`Welcome ${name}`);
    }
  };

  return (
    <div className="flex justify-center items-center mt-10">
      <div className="bg-white shadow-lg rounded-xl p-8 w-80 text-center">
        <h2 className="text-2xl font-bold mb-5 text-blue-600">
          Event Handling Form
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default FormComponent;