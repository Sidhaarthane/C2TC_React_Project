import React from 'react';

function PlacementList({ placements, setEditingPlacement, handleDelete }) {
  return (
    <div className="placement-list">
      <h2>Placement Records</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Company Name</th>
            <th>Role</th>
            <th>Package</th>
            <th>Location</th>
            <th>Eligibility</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {placements.length > 0 ? (
            placements.map((p) => (
              <tr key={p.p_id}>
                <td>{p.p_id}</td>
                <td>{p.companyName}</td>
                <td>{p.role}</td>
                <td>{p.packageOffered}</td>
                <td>{p.location}</td>
                <td>{p.eligibility}</td>
                <td>
                  <button onClick={() => setEditingPlacement(p)}>Edit</button>
                  <button onClick={() => handleDelete(p.p_id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No placement records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default PlacementList;
