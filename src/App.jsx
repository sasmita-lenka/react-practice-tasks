import { useState } from "react";
import Button from "./Components/Button";
import StatusCard from "./Components/StatusCard";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import NavLink from "./Components/Navlink";


export default function App() {
    const [type, setType] = useState("");

  return (
    <div   style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "50px",
      }}>

        
              <Header />

      <Button label="Click Me" />
    
    
      {/* Input first */}
      <input
        type="text"
        placeholder="Type success or error"
        onChange={(e) => setType(e.target.value.toLowerCase())}
        style={{ padding: "10px", width: "250px" }}
      />

      {/* Box below */}
      <StatusCard type={type} />
        <NavLink />
     
      <Footer />
    </div>
  );
}