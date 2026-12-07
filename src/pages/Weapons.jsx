import { useEffect, useState } from "react";
import "./Weapons.css";

import WeaponCard from "../components/WeaponCard.jsx";
import WeaponDetailsModal from "../components/WeaponDetailsModal.jsx";
import AddWeaponForm from "../components/AddWeaponForm.jsx";
import EditWeaponForm from "../components/EditWeaponForm.jsx";

function Weapons() {
    const [weapons, setWeapons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedWeapon, setSelectedWeapon] = useState(null);
    const [editingWeapon, setEditingWeapon] = useState(null);
    const [actionMessage, setActionMessage] = useState("");

    const serverUrl = "https://node-hello-world-ojxv.onrender.com";

    useEffect(() => {
        async function loadWeapons() {
            try {
                const response = await fetch(`${serverUrl}/api/weapons`);
                const data = await response.json();

                setWeapons(data);
                setLoading(false);
            } catch (error) {
                console.error("Could not load weapons:", error);
                setLoading(false);
            }
        }

        loadWeapons();
    }, []);

    function handleWeaponAdded(newWeapon) {
        setWeapons((currentWeapons) => [
            ...currentWeapons,
            newWeapon
        ]);

        setActionMessage("Weapon added successfully!");
    }

    function handleWeaponUpdated(updatedWeapon) {
        setWeapons((currentWeapons) =>
            currentWeapons.map((weapon) =>
                weapon._id === updatedweapon._id
                    ? updatedWeapon
                    : weapon
            )
        );

        setEditingWeapon(null);
        setActionMessage("Weapon updated successfully!");
    }

    async function handleDelete(weapon) {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${weapon.name}?`
        );

        if (!confirmed) {
            return;
        }

        try {
            const response = await fetch(
                `${serverUrl}/api/weapons/${weapon._id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setActionMessage(
                    data.message || "Could not delete weapon."
                );
                return;
            }

            setWeapons((currentWeapons) =>
                currentWeapons.filter(
                    (currentWeapon) =>
                        currentweapon._id !== weapon._id
                )
            );

            setSelectedWeapon(null);
            setEditingWeapon(null);
            setActionMessage("Weapon deleted successfully!");
        } catch (error) {
            console.error("Could not delete weapon:", error);
            setActionMessage("Could not connect to the server.");
        }
    }

    return (
        <main>
            <section className="weapons-heading">
                <p className="section-label">
                    Weapon Database
                </p>

                <h2>Cloud's Weapons</h2>

                <p>
                    Select a weapon to view its details,
                    edit its information, or remove it
                    from the arsenal.
                </p>
            </section>

            {actionMessage && (
                <p className="weapon-action-message">
                    {actionMessage}
                </p>
            )}

            <section className="weapons-grid">
                {loading ? (
                    <p>Loading weapons...</p>
                ) : (
                    weapons.map((weapon) => (
                        <div
                            className="weapon-management-card"
                            key={weapon._id}
                        >
                            <div
                                className="clickable-weapon"
                                onClick={() =>
                                    setSelectedWeapon(weapon)
                                }
                            >
                                <WeaponCard
                                    image={`${serverUrl}/${weapon.image}`}
                                    name={weapon.name}
                                    description={weapon.description}
                                />
                            </div>

                            <div className="weapon-buttons">
                                <button
                                    className="edit-button"
                                    onClick={() => {
                                        setEditingWeapon(weapon);
                                        setActionMessage("");
                                    }}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() =>
                                        handleDelete(weapon)
                                    }
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </section>

            <EditWeaponForm
                weapon={editingWeapon}
                serverUrl={serverUrl}
                onWeaponUpdated={handleWeaponUpdated}
                onCancel={() => setEditingWeapon(null)}
            />

            <AddWeaponForm
                serverUrl={serverUrl}
                onWeaponAdded={handleWeaponAdded}
            />

            <WeaponDetailsModal
                weapon={selectedWeapon}
                onClose={() => setSelectedWeapon(null)}
                serverUrl={serverUrl}
            />
        </main>
    );
}

export default Weapons;