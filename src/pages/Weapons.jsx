import AddWeaponForm from "../components/AddWeaponForm.jsx";
import { useEffect, useState } from "react";
import "./Weapons.css";

import WeaponCard from "../components/WeaponCard.jsx";
import WeaponDetailsModal from "../components/WeaponDetailsModal.jsx";

function Weapons() {
    const [weapons, setWeapons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedWeapon, setSelectedWeapon] = useState(null);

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
}

    return (
        <main>
            <section className="weapons-heading">
                <p className="section-label">Weapon Database</p>
                <h2>Cloud's Weapons</h2>

                <p>
                    Select a weapon to view more information about it.
                </p>
            </section>

            <section className="weapons-grid">
                {loading ? (
                    <p>Loading weapons...</p>
                ) : (
                    weapons.map((weapon) => (
                        <div
                            className="clickable-weapon"
                            key={weapon.id}
                            onClick={() => setSelectedWeapon(weapon)}
                        >
                            <WeaponCard
                                image={`${serverUrl}/${weapon.image}`}
                                name={weapon.name}
                                description={weapon.description}
                            />
                        </div>
                    ))
                )}
            
            </section>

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