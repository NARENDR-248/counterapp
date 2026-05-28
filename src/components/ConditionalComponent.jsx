import React, { useState } from "react";

const ConditionalComponent = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="text-center mt-10">
      <button
        onClick={() => setShow(!show)}
        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg transition duration-300"
      >
        {show ? "Hide Content" : "Show Content"}
      </button>

      {show && (
        <div className="mt-5 bg-gray-100 p-6 rounded-xl shadow-md w-96 mx-auto">
          <h2 className="text-2xl font-bold text-green-600 mb-2">
            Welcome Narendra 👋
          </h2>

          <p className="text-gray-700">
            This content is shown using conditional rendering.
          </p>
        </div>
      )}
    </div>
  );
};

export default ConditionalComponent;