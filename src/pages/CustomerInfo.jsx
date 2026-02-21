import React, { useState, useEffect } from "react";
import "../styles/CustomerInfo.css";
import { useNavigate } from "react-router-dom";

const CustomerInfo = ({
  addCustomer,
  updateCustomer,
  editingIndex,
  customers,
}) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    accountNo: "",
    cardNo: "",
    prefix: "",
    firstName: "",
    middleName: "",
    lastName: "",
    appendName: "",
    address: "",
    state: "",
    district: "",
    block: "",
    city: "",
    gender: "",
    dob: "",
    openingDate: "",
    mobileNo: "",
    typeOfAccountant: "Member",
    typeOfVoter: "",
    accountStatus: "",
  });

  // If editing, load customer data into form
  useEffect(() => {
    if (editingIndex !== null) {
      setFormData(customers[editingIndex]);
    }
  }, [editingIndex, customers]);

  const resetForm = () => {
    setFormData({
      accountNo: "",
      cardNo: "",
      prefix: "",
      firstName: "",
      middleName: "",
      lastName: "",
      appendName: "",
      address: "",
      state: "",
      district: "",
      block: "",
      city: "",
      gender: "",
      dob: "",
      openingDate: "",
      mobileNo: "",
      typeOfAccountant: "Member",
      typeOfVoter: "",
      accountStatus: "",
    });
  };

  // ADD
  const handleInsert = (e) => {
    e.preventDefault();
    alert("Customer added sucessfully!");
    resetForm();
    setEditingIndex(null); // reset editing
  };

  // UPDATE
  const handleUpdate = (e) => {
    e.preventDefault();
    updateCustomer(editingIndex, formData);
    alert("Customer updated sucessfully!");
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  return (
    <div className="container">
      <div className="header">
        <div className="header-left">
          <span>User: Admin</span>
        </div>

        <div className="header-center">
          <h1>Customer Information</h1>
        </div>

        <div className="header-right">
          <span>Date: {new Date().toLocaleDateString("en-GB")}</span>
        </div>
      </div>

      <form className="form">
        <div className="grid">
          <div className="form-group">
            <label>Account No</label>
            <input
              id="accountNo"
              type="text"
              value={formData.accountNo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Card No</label>
            <input
              id="cardNo"
              type="text"
              value={formData.cardNo}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Name</label>
            <div className="name-row">
              <select
                id="prefix"
                value={formData.prefix}
                onChange={handleChange}
              >
                <option value="">Prefix</option>
                <option value="Mr">Mr</option>
                <option value="Mrs">Mrs</option>
              </select>
              <input
                id="firstName"
                type="text"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <input
                id="middleName"
                type="text"
                placeholder="Middle Name"
                value={formData.middleName}
                onChange={handleChange}
              />
              <input
                id="lastName"
                type="text"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
              <input
                id="appendName"
                type="text"
                placeholder="Append Name"
                value={formData.appendName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <textarea
              value={formData.address}
              id="address"
              rows="3"
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label>State</label>
            <select id="state" value={formData.state} onChange={handleChange}>
              <option value="">--Select--</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Goa">Goa</option>
            </select>
          </div>

          <div className="form-group">
            <label>District</label>
            <select
              id="district"
              value={formData.district}
              onChange={handleChange}
            >
              <option value="">--Select--</option>
              <option value="Kolhapur">Kolhapur</option>
              <option value="Sindhudurg">Sindhudurg</option>
              <option value="Sangli">Sangli</option>
            </select>
          </div>

          <div className="form-group">
            <label>Block</label>
            <select id="block" value={formData.block} onChange={handleChange}>
              <option value="">--Select--</option>
              <option value="Radhanagari">Radhanagari</option>
              <option value="Gaganbawada">Gaganbawada</option>
              <option value="Gadhinglaj">Gadhinglaj</option>
            </select>
          </div>

          <div className="form-group">
            <label>City</label>
            <select id="city" value={formData.city} onChange={handleChange}>
              <option value="">--Select--</option>
              <option value="Malwan">Malwan</option>
              <option value="Vengurla">Vengurla</option>
            </select>
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select id="gender" value={formData.gender} onChange={handleChange}>
              <option value="">--Select--</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date Of Birth</label>
            <input
              id="dob"
              type="date"
              value={formData.dob}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Opening Date</label>
            <input
              id="openingDate"
              type="date"
              value={formData.openingDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Mobile No</label>
            <input
              id="mobileNo"
              type="tel"
              pattern="[0-9]{10}"
              placeholder="10-digit number"
              value={formData.mobileNo}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Type Of Accountant</label>
            <select
              id="typeOfAccountant"
              value={formData.typeOfAccountant}
              onChange={handleChange}
            >
              <option value="Member">Member</option>
            </select>
          </div>

          <div className="form-group">
            <label>Type Of Voter</label>
            <select
              id="typeOfVoter"
              value={formData.typeOfVoter}
              onChange={handleChange}
            >
              <option value="">--Select--</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="form-group">
            <label>Account Status</label>
            <select
              id="accountStatus"
              value={formData.accountStatus}
              onChange={handleChange}
            >
              <option value="">--Select--</option>
              <option value="Open">Open</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        <div className="buttons">
          <button
            type="button"
            className="btn secondary"
            onClick={handleInsert}
          >
            New
          </button>
          <button type="button" className="btn primary" onClick={handleUpdate}>
            Update
          </button>
          <button type="button" className="btn danger">
            Exit
          </button>
          <button
            type="button"
            className="btn info"
            onClick={() => navigate("/customers-list")}
          >
            Exit
          </button>
        </div>
      </form>
    </div>
  );
};

export default CustomerInfo;
