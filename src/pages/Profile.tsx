import React from "react";
import Sidebar from "../components/Sidebar/Sidebar.tsx";

const Profile: React.FC = () => {
    return (
        <div className="container">
            <Sidebar />
            <div className="main-content">Profile</div>
        </div>
    );
};

export default Profile;
