import React, { useEffect, useState } from "react";
import axios from "axios";
// import NavBar from "./NavBar";

const ViewPet = () => {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    axios
      .post("http://localhost:3000/view-pet")
      .then((response) => {
        setPets(response.data);
      })
      .catch((error) => {
        console.error("Error fetching pet bookings:", error);
      });
  }, []);

  return (
    <div>
      {/* <NavBar /> */}

      <div className="container" style={{ padding: 10, margin: "50px auto" }}>
        <h1 style={{ marginBottom: 30 }}>View Pet Bookings</h1>

        <div className="table-responsive">
          <table className="table table-striped table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Booking ID</th>
                <th>Pet Name</th>
                <th>Pet Type</th>
                <th>Breed</th>
                <th>Age</th>
                <th>Weight</th>
                <th>Vaccination</th>
                <th>Owner Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Kennel No.</th>
              </tr>
            </thead>

            <tbody>
              {pets.map((pet, index) => (
                <tr key={index}>
                  <td>{pet.bookingid}</td>
                  <td>{pet.petname}</td>
                  <td>{pet.pettype}</td>
                  <td>{pet.breed}</td>
                  <td>{pet.age}</td>
                  <td>{pet.weight}</td>
                  <td>{pet.vaccinationstatus}</td>
                  <td>{pet.ownername}</td>
                  <td>{pet.ownerphone}</td>
                  <td>{pet.owneremail}</td>
                  <td>{pet.checkindate}</td>
                  <td>{pet.checkoutdate}</td>
                  <td>{pet.kennelnumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewPet;