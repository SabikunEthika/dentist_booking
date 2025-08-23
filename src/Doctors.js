import React, { useState } from "react";
import "./Doctors.css";

function Doctors() {
  const doctorsData = [
    {
      id: 1,
      name: "Dr. Anika Rahman",
      email: "anika.rahman@clinic.com",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 2,
      name: "Dr. Karim Hossain",
      email: "karim.hossain@clinic.com",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      id: 3,
      name: "Dr. Farhana Akter",
      email: "farhana.akter@clinic.com",
      image: "https://randomuser.me/api/portraits/women/46.jpg",
    },
    {
      id: 4,
      name: "Dr. Mahmudul Islam",
      email: "mahmudul.islam@clinic.com",
      image: "https://randomuser.me/api/portraits/men/47.jpg",
    },
    {
      id: 5,
      name: "Dr. Jahanara Begum",
      email: "jahanara.begum@clinic.com",
      image: "https://randomuser.me/api/portraits/women/48.jpg",
    },
    {
      id: 6,
      name: "Dr. Sazzad Chowdhury",
      email: "sazzad.chowdhury@clinic.com",
      image: "https://randomuser.me/api/portraits/men/49.jpg",
    },
  ];

  
  const [currentPage, setCurrentPage] = useState(1);
 const doctorsPerPage = doctorsData.length;


  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  const currentDoctors = doctorsData.slice(indexOfFirstDoctor, indexOfLastDoctor);

  const totalPages = Math.ceil(doctorsData.length / doctorsPerPage);

  return (
    <div className="doctors-container">
      <h2>Our Doctors</h2>
      <div className="doctor-list">
        {currentDoctors.map((doc) => (
          <div key={doc.id} className="doctor-card">
            <img src={doc.image} alt={doc.name} />
            <h3>{doc.name}</h3>
            <p>{doc.email}</p>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          ◀ Prev
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}

export default Doctors;
