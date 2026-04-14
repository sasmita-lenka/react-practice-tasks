import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import UserGateway from "./components/UserGateway";
import JSXDemo from "./components/JSXDemo";

function App() {
  return (
    <div>
      <Navbar />

      <JSXDemo /> 

      <UserGateway />

      <Footer />
    </div>
  );
}

export default App;