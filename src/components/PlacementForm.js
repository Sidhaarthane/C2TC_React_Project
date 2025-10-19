import React, { useState, useEffect } from 'react';
import './PlacementForm.css';

const PlacementForm = ({ fetchPlacements, editingPlacement, setEditingPlacement }) => {
  const [p_id, setPId] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [packageOffered, setPackageOffered] = useState('');
  const [location, setLocation] = useState('');
  const [eligibility, setEligibility] = useState('');

  useEffect(() => {
    if (editingPlacement) {
      setPId(editingPlacement.p_id);
      setCompanyName(editingPlacement.companyName);
      setRole(editingPlacement.role);
      setPackageOffered(editingPlacement.packageOffered);
      setLocation(editingPlacement.location);
      setEligibility(editingPlacement.eligibility);
    } else {
      resetForm();
    }
  }, [editingPlacement]);

  const resetForm = () => {
    setPId('');
    setCompanyName('');
    setRole('');
    setPackageOffered('');
    setLocation('');
    setEligibility('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const placement = { p_id, companyName, role, packageOffered, location, eligibility };

    try {
      if (editingPlacement) {
        await fetch(`http://localhost:8080/placementservice/${p_id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(placement),
        });
      } else {
        await fetch('http://localhost:8080/placementservice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(placement),
        });
      }

      fetchPlacements();
      setEditingPlacement(null);
      resetForm();
    } catch (error) {
      console.error('Error saving placement:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingPlacement ? 'Edit Placement' : 'Add Placement'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={p_id}
          onChange={(e) => setPId(e.target.value)}
          placeholder="Placement ID"
          required
          disabled={!!editingPlacement}
        />
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="Company Name"
          required
        />
        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role"
          required
        />
        <input
          type="text"
          value={packageOffered}
          onChange={(e) => setPackageOffered(e.target.value)}
          placeholder="Package Offered"
          required
        />
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          required
        />
        <input
          type="text"
          value={eligibility}
          onChange={(e) => setEligibility(e.target.value)}
          placeholder="Eligibility"
          required
        />
        <button type="submit">{editingPlacement ? 'Update Placement' : 'Add Placement'}</button>
      </form>
    </div>
  );
};

export default PlacementForm;
