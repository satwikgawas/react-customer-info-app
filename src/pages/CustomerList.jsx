import React from "react";
import "../styles/CustomerList.css";
import { CustomerContext } from "../CustomerContext";
import { useNavigate } from "react-router-dom";

const CustomerList = () => {
  const { customers, deleteCustomer } = useContext(CustomerContext);
  const navigate = useNavigate();
  return (
    <div className="list-container">
      {/* Header */}
      <div className="list-header">
        <div>User: Admin</div>
        <h2>Customer List</h2>
        <button onClick={() => navigate("/")}>Add New Customer</button>
        <div>
          Date: {new Date().toLocaleDateString("en-GB").replace(/\//g, "-")}
        </div>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <input type="text" placeholder="🔍 Search by Account No" />
        <input type="text" placeholder="🔍 Search by Card No" />
        <input type="text" placeholder="🔍 Search by Name" />
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="customer-table">
          <thead>
            <tr>
              <th>Actions</th>
              <th>Account No</th>
              <th>Card No</th>
              <th>Name</th>
              <th>Address</th>
              <th>State</th>
              <th>District</th>
              <th>Block</th>
              <th>City</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Opening Date</th>
              <th>Mobile</th>
              <th>Accountant</th>
              <th>Voter</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {customers && customers.length > 0 ? (
              customers.map((customer, index) => (
                <tr key={index}>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editCustomer(index)}
                    >
                      Edit
                    </button>
                    <button onClick={() => deleteCustomer(index)}>
                      Delete
                    </button>
                  </td>
                  <td>{customer.accountNo}</td>
                  <td>{customer.cardNo}</td>
                  <td>{customer.name}</td>
                  <td>{customer.address}</td>
                  <td>{customer.state}</td>
                  <td>{customer.district}</td>
                  <td>{customer.block}</td>
                  <td>{customer.city}</td>
                  <td>{customer.gender}</td>
                  <td>{customer.dob}</td>
                  <td>{customer.openingDate}</td>
                  <td>{customer.mobile}</td>
                  <td>{customer.accountant}</td>
                  <td>{customer.voter}</td>
                  <td
                    className={
                      customer.status === "Open"
                        ? "status-open"
                        : "status-closed"
                    }
                  >
                    {customer.status}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="16" style={{ textAlign: "center" }}>
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerList;
