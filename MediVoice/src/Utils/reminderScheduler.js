
export const getLocalDate = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const checkMedicineReminders = (medicines, onTrigger) => {
  const now = new Date();

  const currentTime =
    `${String(now.getHours()).padStart(2, "0")}:` +
    `${String(now.getMinutes()).padStart(2, "0")}`;

  const today = getLocalDate();

  medicines.forEach((medicine) => {
    const key = `${today}-${medicine.id}-${medicine.time}`;

    const alreadyTriggered =
      localStorage.getItem(key);

    if (
      medicine.active &&
      medicine.time === currentTime &&
      !alreadyTriggered
    ) {
      // Save before triggering to prevent duplicates.
      localStorage.setItem(key, "true");

      onTrigger(medicine);
    }
  });
};
