import React, { useState } from "react";
import Child from "./Child";

const Parent = () => {
  const [employees, setEmployees] = useState([]);

  const addEmployee = (employeeName) => {
    setEmployees([...employees, employeeName]);
  };

  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Employee Management
      </h1>

      <Child sendEmployee={addEmployee} />

      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Employee List
        </h2>

        {employees.length === 0 ? (
          <p className="text-gray-500">
            No Employees Added
          </p>
        ) : (
          <div className="flex flex-col items-center gap-3">
            {employees.map((emp, index) => (
              <div
                key={index}
                className="bg-gray-100 w-72 p-4 rounded-xl shadow-md"
              >
                <h3 className="text-xl font-medium text-gray-800">
                  {emp}
                </h3>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Parent;