import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Services from "./Services";
import Doctors from "./Doctors";
import "./App.css";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState("Home");

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "Services":
        return <Services />;
      case "Doctors":
        return <Doctors />;
      case "Home":
        return (
          <div className="home-container">
            <h2>Welcome to Our Dental Clinic</h2>
            <p>Select a page from the sidebar to get started.</p>
          </div>
        );
      default:
        return <div>Page Not Found</div>;
    }
  };

  return (
    <div className="app">
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        setPage={setCurrentPage}
      />
      <div className={isSidebarOpen ? "main-content expanded" : "main-content collapsed"}>
        {renderPage()}
      </div>
    </div>
  );
}

export default App;

