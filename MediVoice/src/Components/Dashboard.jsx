import {
    Pill,
    CheckCircle,
    Clock,
    AlertCircle
} from "lucide-react";

function Dashboard({ medicines, history, setPage }) {

    const today = new Date();

    const date = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    const todayHistory = history.filter(
        (item) => item.date === date
    );

    const taken = todayHistory.filter(
        (item) => item.status === "Taken"
    ).length;

    const missed = todayHistory.filter(
        (item) => item.status === "Missed"
    ).length;

    const activeMedicines = medicines.filter(
        (medicine) => medicine.active
    );

    const currentTime = today.toTimeString().slice(0, 5);

    const upcoming = activeMedicines.filter(
        (medicine) => medicine.time >= currentTime
    );

    const stats = [
        {
            title: "Total Medicines",
            value: medicines.length,
            icon: Pill
        },
        {
            title: "Active Medicines",
            value: activeMedicines.length,
            icon: Clock
        },
        {
            title: "Taken Today",
            value: taken,
            icon: CheckCircle
        },
        {
            title: "Missed Today",
            value: missed,
            icon: AlertCircle
        }
    ];

    return (

        <div className="page">

            <div className="welcome">

                <div>
                    <h1>Welcome to MediVoice!</h1>
                    <p>Stay healthy. Never miss your medicine.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => setPage("Add Medicine")}
                >
                    + Add Medicine
                </button>

            </div>


            <div className="stats-grid">

                {stats.map((item) => {

                    const Icon = item.icon;

                    return (

                        <div className="stat-card" key={item.title}>

                            <Icon size={28} />

                            <h2>{item.value}</h2>

                            <p>{item.title}</p>

                        </div>

                    );

                })}

            </div>


            <div className="section-heading">

                <h2>Upcoming Medicines</h2>

                <button
                    className="text-btn"
                    onClick={() => setPage("Medicines")}
                >
                    View All
                </button>

            </div>


            {upcoming.length === 0 ? (

                <p>No upcoming medicines for today.</p>

            ) : (

                <div className="medicine-grid">

                    {upcoming
                        .sort((a, b) =>
                            a.time.localeCompare(b.time)
                        )
                        .map((medicine) => (

                            <div
                                className="medicine-card"
                                key={medicine.id}
                            >

                                <div className="medicine-icon">
                                    <Pill size={30} />
                                </div>

                                <div className="medicine-info">

                                    <h3>{medicine.name}</h3>

                                    <p>{medicine.dosage}</p>

                                    <p>Time: {medicine.time}</p>

                                    <p>{medicine.instructions}</p>

                                </div>

                            </div>

                        ))}

                </div>

            )}

        </div>

    );

}

export default Dashboard;