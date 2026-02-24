import {Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.tsx";
//Pages
import Home from './pages/Home';
//404
import NotFound from "./pages/NotFound.tsx";
import './style.css'
function App() {
  return (
    <>
            <ScrollToTop/>
          <Routes>
               <Route path="/" element={<Home />} />
            {/*Catch all 404*/}
            <Route path="*" element={<NotFound/>}/>
          </Routes>
    </>
  )
}
export default App
