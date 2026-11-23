import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Libraryheader from './components/LibraryHeader'
import LibraryMain from './components/LibraryMain'
import ButtonMain from './components/LibraryButton'
import LibraryLogin from './components/LibraryLogin'
import Office from './components/Office'
import OfficeList from './components/OfficeList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
  
    <Office />
    <OfficeList />

  

    </>

    
  )
}

export default App
