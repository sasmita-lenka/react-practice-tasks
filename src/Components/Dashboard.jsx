import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import StatusFooter from "./StatusFooter";

export default function Dashboard() {
  return (
   <div>
      {/* Top section */}
      <div style={{ display: "flex", minHeight: "80vh" }}>
        <div style={{ width: "25%" }}>
          <Sidebar />
        </div>

        <div style={{ width: "75%" }}>
          <MainContent />
        </div>
      </div>

      {/* Footer */}
      <StatusFooter />
    </div>
  );
}