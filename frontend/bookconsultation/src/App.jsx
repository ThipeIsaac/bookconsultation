import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from "./Components/Login";
import SignUp from "./Components/SignUp";
import LecturePage from "./Pages/lecturePage";
import StudentPage from "./Pages/studentPage";
import ProtectedRoute from './RoutesProtection/ProtectedRoute';

function App() {

  return (

  <BrowserRouter>

    <Routes>

      <Route  path = "/" element = {<Login />} />
      <Route path = "/signup" element = {<SignUp/>} />

      <Route path = "/student/studentpage" element = {
      <ProtectedRoute requiredRole = "student"> 
        <StudentPage/>
      </ProtectedRoute>} />
      
      <Route path = "/lecture/lecturepage" element = {
        <ProtectedRoute requiredRole = "lecture">
          <LecturePage />
        </ProtectedRoute>
      } />

    </Routes>
    
  </BrowserRouter>

  );

}

export default App
