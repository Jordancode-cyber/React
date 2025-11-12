import React from "react";

function UserCard({ name, course, email, address, contact }) {
    return (
        <div className="user-card">
            <h3>{name}</h3>
            <p><strong>Course:</strong> {course}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Address:</strong> {address}</p>
            <p><strong>Contact:</strong> {contact}</p>
        </div>
    );
}

export default UserCard;