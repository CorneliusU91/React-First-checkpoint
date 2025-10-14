import React from 'react'
import ProfileCard from './ProfileCard'
import users from '../../mockdate/user'


const ProfileList = () => {
  return (
    <div className = 'container my-5'>
        <h2 className = 'text-center text-primary'>Staff List</h2>
        <div style = {{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center", marginTop: "20px" }}>
            {users.map((user, index) => (
                <ProfileCard 
                key = {index}
                fullname = {user.fullname}
                Job = {user.job}
                branch = {user.branch}
                profileImg = {user.profileImg}
                />
            ))}
            

        </div>
    </div>
  )
}

export default ProfileList