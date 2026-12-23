
import MedicineCard from "./MedicineCard";

function MedicineList({
  medicines,
  onDelete,
  onToggle
}) {

  return (
    <div className="page">

      <h1>My Medicines</h1>

      <p>Manage your medicine schedules.</p>

      {medicines.length === 0 ? (
        <div className="empty-state">
          <h2>No medicines found</h2>
          <p>Add your first medicine to get started.</p>
        </div>
      ) : (

        <div className="medicine-grid">

          {medicines.map((medicine) => (

            <MedicineCard
              key={medicine.id}
              medicine={medicine}
              onDelete={onDelete}
              onToggle={onToggle}
            />

          ))}

        </div>

      )}

    </div>
  );
}

export default MedicineList;
