
import React from 'react'
import { useState,useEffect } from 'react';
const Dashboard = () => {

    const [candidates, setCandidates] = useState([]);
  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const response = await fetch("https://randomuser.me/api/?results=10");
        const data = await response.json();
        const formatted = data.results.map((user, index) => ({
          id: index + 1,
          name: `${user.name.first} ${user.name.last}`,
          email: user.email,
          phone:user.phone,
          jobTitle: "Frontend Developer",
          status: "Pending", 
        }));
        setCandidates(formatted);
      } catch (error) {
        console.error("Error fetching candidates:", error);
      }
    };

    fetchCandidates();
  }, []);
  
  return (
 <>
 <div style={{ padding: "20px" }}>
      <h2>Candidate Dashboard</h2>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Job Title</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {candidates.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name} <button onClick={() => alert(`Referral given for ${c.name}`)}> Add refferel</button></td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.jobTitle}</td>
              <td>{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
 
 </>
  )
}

export default Dashboard;
