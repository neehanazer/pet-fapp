import React from "react";
import axios from "axios";
// import NavBar from "./NavBar";

const AddPet = () => {
  const [data, setData] = React.useState({
    bookingid: "",
    petname: "",
    pettype: "",
    breed: "",
    age: "",
    weight: "",
    vaccinationstatus: "",
    ownername: "",
    ownerphone: "",
    owneremail: "",
    checkindate: "",
    checkoutdate: "",
    kennelnumber: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3000/add-pet", data)
      .then((res) => {
        alert("Pet Booking Added Successfully");

        setData({
          bookingid: "",
          petname: "",
          pettype: "",
          breed: "",
          age: "",
          weight: "",
          vaccinationstatus: "",
          ownername: "",
          ownerphone: "",
          owneremail: "",
          checkindate: "",
          checkoutdate: "",
          kennelnumber: "",
        });
      })
      .catch((err) => {
        alert("Error Adding Pet Booking");
        console.log(err);
      });
  };

  return (
    <div>
      {/* <NavBar /> */}

      <div className="container" style={{ padding: 10, margin: 50 }}>
        <h2 style={{ marginBottom: 40 }}>Add Pet Booking</h2>

        <form onSubmit={handleSubmit} className="row g-3">

          <div className="col-md-6">
            <label className="form-label">Booking ID</label>
            <input
              type="text"
              className="form-control"
              name="bookingid"
              value={data.bookingid}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Pet Name</label>
            <input
              type="text"
              className="form-control"
              name="petname"
              value={data.petname}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Pet Type</label>
            <input
              type="text"
              className="form-control"
              name="pettype"
              value={data.pettype}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Breed</label>
            <input
              type="text"
              className="form-control"
              name="breed"
              value={data.breed}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Age</label>
            <input
              type="number"
              className="form-control"
              name="age"
              value={data.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Weight (kg)</label>
            <input
              type="number"
              className="form-control"
              name="weight"
              value={data.weight}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Vaccination Status</label>
            <select
              className="form-select"
              name="vaccinationstatus"
              value={data.vaccinationstatus}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label">Owner Name</label>
            <input
              type="text"
              className="form-control"
              name="ownername"
              value={data.ownername}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Owner Phone</label>
            <input
              type="text"
              className="form-control"
              name="ownerphone"
              value={data.ownerphone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Owner Email</label>
            <input
              type="email"
              className="form-control"
              name="owneremail"
              value={data.owneremail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Check-in Date</label>
            <input
              type="date"
              className="form-control"
              name="checkindate"
              value={data.checkindate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Check-out Date</label>
            <input
              type="date"
              className="form-control"
              name="checkoutdate"
              value={data.checkoutdate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Kennel Number</label>
            <input
              type="text"
              className="form-control"
              name="kennelnumber"
              value={data.kennelnumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddPet;