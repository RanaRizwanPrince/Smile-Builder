import './App.css'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle";
import Home from './Components/Home';
import ConstructionPreloader from "./Components/ConstructionPreloader";
function App() {
  return (
    <>
      <Home />
      <ConstructionPreloader />
    </>
  )
}
export default App