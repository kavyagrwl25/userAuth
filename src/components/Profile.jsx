import React, { useState } from 'react';
import UserInfo from './UserInfo';
import EditProfile from './EditProfile';

function Profile() {

    const [isEditing, setIsEditing] = useState(false);

    return (
        <div className="bg-gray-100 shadow-md rounded-lg p-6">
            <h1>Profile Section</h1>

            <UserInfo />

            <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                onClick={() => setIsEditing(true)}
            >
                Edit Profile
            </button>

            {isEditing && <EditProfile setIsEditing={setIsEditing} />}
        </div>
    );
}

export default Profile;