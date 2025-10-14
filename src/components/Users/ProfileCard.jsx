import React from 'react'
import './profile.css'


const ProfileCard = (props) => {
  return (
    <div className = 'card'>
        <img src={props.profileImg || 'no-picture.png'} alt={props.fullname || 'Profile'} />
        <h3>{props.fullname} </h3>
        <p>{props.Job}</p>
        <p>{props.branch}</p>
        
    </div>
  )
}

export default ProfileCard