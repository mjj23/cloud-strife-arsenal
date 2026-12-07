import { useEffect, useState } from "react";
import "./EditWeaponForm.css";

function EditWeaponForm({ weapon, serverUrl, onWeaponUpdated, onCancel }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (weapon) {
            setName(weapon.name);
            setDescription(weapon.description);
            setImage(null);
            setMessage("");
        }
    }, [weapon]);

    if (!weapon) {
        return null;
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");

        if (name.trim().length < 3 || name.trim().length > 50) {
            setMessage("Weapon name must be between 3 and 50 characters.");
            return;
        }

        if (
            description.trim().length < 10 ||
            description.trim().length > 200
        ) {
            setMessage(
                "Description must be between 10 and 200 characters."
            );
            return;
        }

        const formData = new FormData();

        formData.append("name", name.trim());
        formData.append("description", description.trim());

        if (image) {
            formData.append("image", image);
        }

        try {
            const response = await fetch(
                `${serverUrl}/api/weapons/${weapon._id}`,
                {
                    method: "PUT",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Could not update weapon.");
                return;
            }

            onWeaponUpdated(data.weapon);
            setMessage("Weapon updated successfully!");
        } catch (error) {
            console.error("Could not update weapon:", error);
            setMessage("Could not connect to the server.");
        }
    }

    return (
        <section className="edit-weapon-section">
            <p className="section-label">Arsenal Management</p>

            <h2>Edit Weapon</h2>

            <form
                className="edit-weapon-form"
                onSubmit={handleSubmit}
                encType="multipart/form-data"
            >
                <div className="form-group">
                    <label htmlFor="edit-name">
                        Weapon Name
                    </label>

                    <input
                        id="edit-name"
                        type="text"
                        value={name}
                        onChange={(event) =>
                            setName(event.target.value)
                        }
                        minLength="3"
                        maxLength="50"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="edit-description">
                        Description
                    </label>

                    <textarea
                        id="edit-description"
                        value={description}
                        onChange={(event) =>
                            setDescription(event.target.value)
                        }
                        minLength="10"
                        maxLength="200"
                        rows="5"
                        required
                    ></textarea>
                </div>

                <div className="form-group">
                    <label htmlFor="edit-image">
                        Replace Picture
                    </label>

                    <input
                        id="edit-image"
                        type="file"
                        accept="image/*"
                        onChange={(event) =>
                            setImage(event.target.files[0])
                        }
                    />

                    <p className="image-help">
                        Leave this blank to keep the current picture.
                    </p>
                </div>

                <div className="edit-form-buttons">
                    <button type="submit">
                        Save Changes
                    </button>

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                </div>
            </form>

            {message && (
                <p className="edit-form-message">
                    {message}
                </p>
            )}
        </section>
    );
}

export default EditWeaponForm;