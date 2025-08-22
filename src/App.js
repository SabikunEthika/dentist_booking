import Sidebar from "./Sidebar.js";
import Services from "./Services.js";

function App() {
  return(
    <div style={{ display: "flex" }}>
      <Sidebar />     
      <Services />
    </div>
  );
}

export default App;
