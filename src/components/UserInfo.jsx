import React, { useContext } from 'react'
import UserContext from '../context/UserContext'



function UserInfo() {

    const {user} = useContext(UserContext);

  return (
    <div className="bg-gray-200 shadow-md rounded-lg p-6">
      <h1>Current user</h1>
      <p>Username: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Contact to: {user.email}</p>
    </div>
  )
}

export default UserInfo
