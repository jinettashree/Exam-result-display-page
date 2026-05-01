
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import RollNumber from './page/RollNumber'
import MarkDetails from './page/MarkDetails'


function App() {


  return (
    <>
      <BrowserRouter>

      <Routes>
        <Route path="/" element={<RollNumber/>}></Route>
        
        <Route path="/:rollNumber" element={<MarkDetails/>}></Route>
        <Route path="/mark-details" element={<MarkDetails/>}> </Route>
      </Routes>
      </BrowserRouter>


    </>
  )
}

export default App
