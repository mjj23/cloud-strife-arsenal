import { useState } from "react";
import "./AddWeaponForm.css";

function AddWeaponForm({ serverUrl, onWeaponAdded }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [message, setMessage] = useState("");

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

        if (!image) {
            setMessage("Please choose a weapon picture.");
            return;
        }

        const formData = new FormData();

        formData.append("name", name.trim());
        formData.append("description", description.trim());
        formData.append("image", image);

        try {
            const response = await fetch(`${serverUrl}/api/weapons`, {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Could not add weapon.");
                return;
            }

            onWeaponAdded(data.weapon);

            setMessage("Weapon added successfully!");
            setName("");
            setDescription("");
            setImage(null);

            event.target.reset();
        } catch (error) {
            console.error("Could not add weapon:", error);
            setMessage("Could not connect to the server.");
        }
    }

    return (
        <section className="add-weapon-section">
            <p className="section-label">Arsenal Management</p>

            <h2>Add a Weapon</h2>

            <p className="form-intro">
                Add a new weapon and picture to the Cloud Strife Arsenal.
            </p>

            <form
                className="add-weapon-form"
                onSubmit={handleSubmit}
                encType="multipart/form-data"
            >
                <div className="form-group">
                    <label htmlFor="weapon-name">
                        Weapon Name
                    </label>

                    <input
                        id="weapon-name"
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
                    <label htmlFor="weapon-description">
                        Description
                    </label>

                    <textarea
                        id="weapon-description"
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
                    <label htmlFor="weapon-image">
                        Weapon Picture
                    </label>

                    <input
                        id="weapon-image"
                        type="file"
                        accept="image/*"
                        onChange={(event) =>
                            setImage(event.target.files[0])
                        }
                        required
                    />
                </div>

                <button type="submit">
                    Add Weapon
                </button>
            </form>

            {message && (
                <p className="weapon-form-message">
                    {message}
                </p>
            )}
        </section>
    );
}

export default AddWeaponForm;