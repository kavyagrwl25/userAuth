import React, { useContext, useState } from 'react'
import UserContext from '../context/UserContext'

function EditProfile({setIsEditing}) {

    const {user, setUser} = useContext(UserContext);
    
    const [name, setName] = useState(user.name)
    const [age, setAge] = useState(user.age)
    const [email, setEmail] = useState(user.email)

    function handleEdit() {
        setUser(prev => ({
            ...prev, 
                name,
                age,
                email
        }))
    }

  return (
    <div>
      <input className="border border-gray-300 rounded py-2 px-4" value={name} onChange={(e) => setName(e.target.value)} />
      <input className="border border-gray-300 rounded py-2 px-4" value={age} onChange={(e) => setAge(e.target.value)} />
      <input className="border border-gray-300 rounded py-2 px-4" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button className="btn btn-primary border border-gray-300 rounded py-2 px-4 hover:bg-blue-600 cursor-pointer" onClick={handleEdit} onClick={() => setIsEditing(false)}>Save</button>
    </div>
  )
}

export default EditProfile
