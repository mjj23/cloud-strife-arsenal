import "./WeaponDetailsModal.css";

function WeaponDetailsModal({ weapon, onClose, serverUrl }) {
    if (!weapon) {
        return null;
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="weapon-modal"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Close weapon details"
                >
                    ✕
                </button>

                <img
                    src={`${serverUrl}/${weapon.image}`}
                    alt={weapon.name}
                />

                <div className="modal-content">
                    <p className="section-label">Weapon Details</p>
                    <h2>{weapon.name}</h2>
                    <p>{weapon.description}</p>

                    <p className="weapon-id">
                        Arsenal ID: {weapon._id}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default WeaponDetailsModal;