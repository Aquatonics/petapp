import React, { useState } from "react";
import PetList from "./components/PetList";

function App() {
  const [animalFilter, setAnimalFilter] = useState("");

  return (
    <div
      className="container py-5"
      style={{ minHeight: "100vh" }}
    >
      <div className="text-center mb-4">
        <h1 className="fw-bold text-dark">Pet Finder</h1>
        <p className="text-muted">
          Browse and search your favorite pets by type
        </p>
      </div>

      <div className="card shadow-sm border-0 rounded-4 p-4 mb-4">
        <label className="form-label fw-semibold text-dark">
          Filter by animal:
        </label>
        <select
          className="form-select form-select-lg rounded-3"
          value={animalFilter}
          onChange={(e) => setAnimalFilter(e.target.value)}
        >
          <option value="">All Animals</option>
          <option value="dog">Dogs</option>
          <option value="cat">Cats</option>
          <option value="bird">Birds</option>
          <option value="lizard">Lizards</option>
        </select>
      </div>

      <PetList filter={animalFilter} />
    </div>
  );
}

export default App;