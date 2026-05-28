// ProfileCard.js
import React from "react";


const ProfileCard = (props) => {
    const { name, role, image, skills, status } = props.data;
  return (
    <div className="card">
      <div className="status">
        <span className={status === "Online" ? "online" : "offline"}></span>
        {status}
      </div>

      <img src={image} alt={name} className="profile-img" />

      <h2>{name}</h2>

      <p className="role">{role}</p>

      <div className="skills">
        {skills.map((skill, index) => (
          <span key={index} className="skill">
            {skill}
          </span>
        ))}
      </div>

      <button>View Profile</button>
    </div>
  );
};

export default ProfileCard;