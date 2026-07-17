import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import UserContext from './context/UserContext';
import { useState } from 'react';
function App() {
  
  const data = {
    name: 'John Doe',
    age: 30,
    email: 'john.doe@example.com'
  };
  const [user, setUser] = useState(data);

  return ( 
    <>
    <div className="bg-green-100 min-h-screen">

        <Navbar />
        <UserContext.Provider value={{user, setUser}}>
          <Dashboard />
        </UserContext.Provider>
        <Footer />      
      </div>
    </>
  )
}

export default App
