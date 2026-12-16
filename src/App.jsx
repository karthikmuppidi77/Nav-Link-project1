import { Route, Routes } from "react-router-dom";
import {MainLayout} from "./layouts/MainLayout";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Home from "./pages/Home";
// import css from "./App.css"

function App(){
    return(
        <Routes>
           <Route>
              <Route element={<MainLayout/>}>
               <Route path="/" element={<Home/>}/>
               <Route path="/About" element={<About/>}/>
               <Route path="/Contact" element={<Contact/>}/>
             </Route>
            </Route> 
         </Routes>
    )
}


export default App;