import Sidebar from "./components/Sidebar";
import MyDrones from "./pages/MyDrones";

const App = () => {
  return (
    <div className="layout">
      <Sidebar />
      <MyDrones />
    </div>
  );
};
export default App;

