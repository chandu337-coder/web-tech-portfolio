import React, { useState } from "react";

function StudentForm() {
  const [name, setName] = useState("");
  const [dbms, setDbms] = useState("");
  const [wt, setWt] = useState("");
  const [se, setSe] = useState("");
  const [total, setTotal] = useState(null);

  function calculateTotal() {
    let sum = Number(dbms) + Number(wt) + Number(se);
    setTotal(sum);
  }

  return (
    <div>
      <h2>Student Marks Entry</h2>

      <label>Student Name:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <label>DBMS:</label>
      <input
        type="number"
        value={dbms}
        onChange={(e) => setDbms(e.target.value)}
      />

      <br /><br />

      <label>WT:</label>
      <input
        type="number"
        value={wt}
        onChange={(e) => setWt(e.target.value)}
      />

      <br /><br />

      <label>SE:</label>
      <input
        type="number"
        value={se}
        onChange={(e) => setSe(e.target.value)}
      />

      <br /><br />

      <button onClick={calculateTotal}>
        Calculate Total
      </button>

      {total !== null && (
        <div>
          <h3>Student Details</h3>
          <p>Name: {name}</p>
          <p>Total Marks: {total}</p>
        </div>
      )}
    </div>
  );
}
export default StudentForm;