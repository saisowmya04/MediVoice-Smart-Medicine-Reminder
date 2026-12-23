
export const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission === "denied") {
    return false;
  }

  const permission = await Notification.requestPermission();

  return permission === "granted";
};

export const showNotification = (medicine) => {
  if (
    "Notification" in window &&
    Notification.permission === "granted"
  ) {
    const notification = new Notification(
      "MediVoice - Medicine Reminder",
      {
        body: `Time to take ${medicine.name} (${medicine.dosage})`,
        icon: "/medicine-icon.png",
        tag: `medicine-${medicine.id}`
      }
    );

    notification.onclick = () => {
      window.focus();
      notification.close();
    };
  }
};
