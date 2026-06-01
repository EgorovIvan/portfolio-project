import React, { useState } from "react";
import "./Profile.scss";
import Sidebar from "../../components/Sidebar/Sidebar.tsx";
interface ProfileData {
    name: string;
    email: string;
    bio: string;
}

const Profile: React.FC = () => {
    const [profile, setProfile] = useState<ProfileData>({
        name: "John Doe",
        email: "johndoe@example.com",
        bio: "Frontend Developer | Passionate about React and TypeScript",
    });

    const [isEditing, setIsEditing] = useState(false);
    const [profileImage, setProfileImage] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProfile((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        setIsEditing(false);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="container">
            <Sidebar />
            <div className="profile">
                <div className="profile__container">
                    {/* Заголовок */}
                    <h1 className="profile__title">Мой профиль</h1>

                    {/* Блок с фото и данными */}
                    <div className="profile__content">
                        {/* Фото профиля */}
                        <div className="profile__image-section">
                            <label htmlFor="profile-image" className="profile__image-label">
                                {profileImage ? (
                                    <img
                                        src={profileImage}
                                        alt="Profile"
                                        className="profile__image"
                                    />
                                ) : (
                                    <div className="profile__image-placeholder">+</div>
                                )}
                            </label>
                            <input
                                type="file"
                                id="profile-image"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="profile__image-input"
                            />
                            <p className="profile__image-text">Загрузить фото</p>
                        </div>

                        {/* Данные профиля */}
                        <div className="profile__details">
                            {isEditing ? (
                                <>
                                    <input
                                        type="text"
                                        name="name"
                                        value={profile.name}
                                        onChange={handleInputChange}
                                        placeholder="Имя"
                                        className="profile__input"
                                    />
                                    <input
                                        type="email"
                                        name="email"
                                        value={profile.email}
                                        onChange={handleInputChange}
                                        placeholder="Email"
                                        className="profile__input"
                                    />
                                    <textarea
                                        name="bio"
                                        value={profile.bio}
                                        onChange={handleInputChange}
                                        placeholder="О себе"
                                        className="profile__textarea"
                                    />
                                    <button onClick={handleSave} className="profile__save-button">
                                        Сохранить
                                    </button>
                                </>
                            ) : (
                                <>
                                    <p className="profile__detail">
                                        <strong>Имя:</strong> {profile.name}
                                    </p>
                                    <p className="profile__detail">
                                        <strong>Email:</strong> {profile.email}
                                    </p>
                                    <p className="profile__detail">
                                        <strong>О себе:</strong> {profile.bio}
                                    </p>
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="profile__edit-button"
                                    >
                                        Редактировать
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
