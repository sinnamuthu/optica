import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AboutPage from "./pages/Aboutus";
import  Contact  from "./pages/Contact";
import Award from "./pages/Awards";
import { Events } from "./pages/Events";




function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about-us" element={<AboutPage />} />
      <Route path="/contact" element={ <Contact/> } />
       <Route path="/awards" element={ <Award/> } />
       <Route path="/events" element={ <Events/>  }/>

    </Routes>
  );
}

export default App;
