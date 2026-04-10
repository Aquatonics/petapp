import React, { useState } from "react";
import pets from "../data";

function PetList({ filter }) {
  const [search, setSearch] = useState("");

  const filteredPets = pets.filter((pet) => {
    return (
      pet.animal.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "" || pet.animal === filter)
    );
  });

  return (
    <div className="card shadow-lg border-0 rounded-4 p-4 mt-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">Search Your Favorite Pet</h2>
        <p className="text-muted mb-0">
          Search by animal type like dog, cat, bird, or lizard
        </p>
      </div>

      <div className="mb-4">
        <input
          type="text"
          className="form-control form-control-lg rounded-3"
          placeholder="Type an animal..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredPets.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Animal</th>
                <th>Specialty</th>
              </tr>
            </thead>
            <tbody>
              {filteredPets.map((pet) => (
                <tr key={pet.id}>
                  <td>
                    <img
                      src={pet.image}
                      alt={pet.name}
                      width="90"
                      height="90"
                      className="img-thumbnail rounded-circle shadow-sm"
                      style={{ objectFit: "cover" }}
                    />
                  </td>
                  <td className="fw-semibold">{pet.name}</td>
                  <td className="text-capitalize">{pet.animal}</td>
                  <td>{pet.specialty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="alert alert-warning text-center mt-3" role="alert">
          No pets found matching your search.
        </div>
      )}
    </div>
  );
}

export default PetList;