import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./sidebar";
import AddUser from "./AddUser";
import Contact from './Contact';
import About from "./About";

function Home() {
  return <h1 className="text-2xl">Sorry!<br></br>  no content on this page</h1>;
}

function App() {
  return (
    <BrowserRouter>

      
      <Navbar />

    
      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-user" element={<AddUser />} />
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/About" element={<About/>}/>
          </Routes>
        </div>
      </div>

    </BrowserRouter>
  );
}

export default App;
