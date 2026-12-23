
import React, { useState } from "react";
import { addMedicine } from "../Services/medicineService";
import "./AddMedicine.css";

function AddMedicine({ onMedicineAdded, userId }) {

    const [medicine, setMedicine] = useState({
        name: "",
        dosage: "",
        time: "",
        frequency: "Daily",
        instructions: "",
        active: true
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setMedicine((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!medicine.name.trim() || !medicine.dosage.trim() || !medicine.time) {
            alert("Please fill in all required fields.");
            return;
        }

        try {
            setLoading(true);

            const storedUser =
                JSON.parse(localStorage.getItem("medivoiceUser")) ||
                JSON.parse(localStorage.getItem("user")) ||
                null;

            const loggedInUserId = userId || storedUser?.id;

            if (!loggedInUserId) {
                alert("Please login before adding medicine.");
                return;
            }

            const newMedicine = {
                ...medicine,
                name: medicine.name.trim(),
                dosage: medicine.dosage.trim(),
                instructions: medicine.instructions.trim(),
                userId: loggedInUserId
            };

            await addMedicine(newMedicine);

            alert("Medicine added successfully!");

            setMedicine({
                name: "",
                dosage: "",
                time: "",
                frequency: "Daily",
                instructions: "",
                active: true
            });

            if (onMedicineAdded) {
                await onMedicineAdded();
            }

        } catch (error) {
            console.error("Error adding medicine:", error);
            alert("Unable to add medicine.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-medicine-page">

            <div className="add-medicine-card">

                <h2>Add New Medicine</h2>
                <p className="form-subtitle">
                    Enter your medicine details and set your reminder.
                </p>

                <form onSubmit={handleSubmit} className="medicine-form">

                    <div className="form-group">
                        <label>Medicine Name *</label>
                        <input
                            type="text"
                            name="name"
                            value={medicine.name}
                            onChange={handleChange}
                            placeholder="Enter medicine name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Dosage *</label>
                        <input
                            type="text"
                            name="dosage"
                            value={medicine.dosage}
                            onChange={handleChange}
                            placeholder="Example: 500mg"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Medicine Time *</label>
                        <input
                            type="time"
                            name="time"
                            value={medicine.time}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Frequency</label>
                        <select
                            name="frequency"
                            value={medicine.frequency}
                            onChange={handleChange}
                        >
                            <option value="Daily">Daily</option>
                            <option value="Weekly">Weekly</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Instructions</label>
                        <textarea
                            name="instructions"
                            value={medicine.instructions}
                            onChange={handleChange}
                            placeholder="Example: Take after food"
                            rows="4"
                        />
                    </div>

                    <button
                        type="submit"
                        className="add-medicine-btn"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : "Add Medicine"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AddMedicine;
