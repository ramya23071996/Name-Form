// src/NameForm.js
import React, { useState } from 'react';
import './NameForm.css';

function NameForm() {
  const [inputName, setInputName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(inputName);
  };

  return (
    <div className="form-container">
      <h2>📝 Name Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          className="name-input"
        />
        <button type="submit" className="submit-button">Submit</button>
      </form>
      {submittedName && (
        <p className="name-output">Hello, <strong>{submittedName}</strong>!</p>
      )}
    </div>
  );
}

export default NameForm;