import { useEffect, useState } from "react";
import "./EditWeaponForm.css";

function EditWeaponForm({ weapon, serverUrl, onWeaponUpdated, onCancel }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("images/buster-sword.png");
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (weapon) {
            setName(weapon.name);
            setDescription(weapon.description);
            setImage(weapon.image);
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

        if (!image) {
            setMessage("Please choose an image.");
            return;
        }

        const updatedWeapon = {
            name: name.trim(),
            description: description.trim(),
            image: image
        };

        try {
            const response = await fetch(
                `${serverUrl}/api/weapons/${weapon.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedWeapon)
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

            <form className="edit-weapon-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="edit-name">Weapon Name</label>

                    <input
                        id="edit-name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        minLength="3"
                        maxLength="50"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="edit-description">Description</label>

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
                    <label htmlFor="edit-image">Weapon Image</label>

                    <select
                        id="edit-image"
                        value={image}
                        onChange={(event) => setImage(event.target.value)}
                    >
                        <option value="images/buster-sword.png">
                            Buster Sword Image
                        </option>
                        <option value="images/crystal-sword1.png">
                            Crystal Sword Image
                        </option>
                        <option value="images/rune-blade.png">
                            Rune Blade Image
                        </option>
                        <option value="images/umbral-blade.png">
                            Umbral Blade Image
                        </option>
                        <option value="images/igneous-saber.png">
                            Igneous Saber Image
                        </option>
                        <option value="images/sleek-saber.png">
                            Sleek Saber Image
                        </option>
                        <option value="images/slipstream-saber.png">
                            Slipstream Saber Image
                        </option>
                    </select>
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