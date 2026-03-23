
import { MainHomePage } from './components/mainHomePage';
import './styles/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';


function App() {

  return (
    <BrowserRouter>
      {/*we create a container for all */}
      <div className="app">
        <Routes>
          <Route path='/' element={<MainHomePage/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
