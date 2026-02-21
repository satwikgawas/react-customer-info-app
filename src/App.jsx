import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CustomerInfo from "./CustomerInfo";
import CustomerList from "./CustomerList";

function App() {
  const [customers, setCustomers] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null); // tracks which customer is being edited

  // ADD CUSTOMER
  const addCustomer = (cust) => setCustomers([...customers, cust]);

  // START EDIT CUSTOMER
  const editCustomer = (index) => {
    setEditingIndex(index); // store index of customer to edit
  };

  // UPDATE CUSTOMER
  const updateCustomer = (updatedCustomer) => {
    if (editingIndex !== null) {
      const updatedList = customers.map((cust, i) =>
        i === editingIndex ? updatedCustomer : cust,
      );
      setCustomers(updatedList);
      setEditingIndex(null); // clear editing
    }
  };

  // DELETE CUSTOMER
  const deleteCustomer = (index) => {
    const filtered = customers.filter((_, i) => i !== index);
    setCustomers(filtered);
    alert("Customer deleted successfully!");
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <CustomerInfo
              addCustomer={addCustomer}
              updateCustomer={updateCustomer}
              editingIndex={editingIndex}
              customers={customers}
            />
          }
        />
        <Route
          path="/customer-list"
          element={
            <CustomerList
              customers={customers}
              editCustomer={editCustomer}
              deleteCustomer={deleteCustomer}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
