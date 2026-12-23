import { Trash2, Clock, Pill } from "lucide-react";

function MedicineCard({ medicine, onDelete, onToggle }) {

    return (

        <div className="medicine-card">

            <div className="medicine-icon">
                <Pill size={30} />
            </div>

            <div className="medicine-info">

                <h3>{medicine.name}</h3>

                <p>
                    <Pill size={15} />
                    {medicine.dosage}
                </p>

                <p>
                    <Clock size={15} />
                    {medicine.time}
                </p>

                <p>{medicine.instructions}</p>

                <span
                    className={
                        medicine.active
                            ? "status-active"
                            : "status-inactive"
                    }
                >
                    {medicine.active ? "Active" : "Inactive"}
                </span>

                <div className="card-actions">

                    <button
                        className="secondary-btn"
                        onClick={() => onToggle(medicine)}
                    >
                        {medicine.active ? "Disable" : "Enable"}
                    </button>

                    <button
                        className="delete-btn"
                        onClick={() => onDelete(medicine.id)}
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>

                </div>

            </div>

        </div>

    );

}

export default MedicineCard;