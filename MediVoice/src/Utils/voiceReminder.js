
export const speakReminder = (medicine) => {
  if (!("speechSynthesis" in window)) {
    alert("Voice reminders are not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const message = `
    Hello! This is your medicine reminder.
    It is time to take ${medicine.name}.
    Your prescribed dosage is ${medicine.dosage}.
    Instructions: ${medicine.instructions}.
    Please take your medicine according to your prescription.
  `;

  const speech = new SpeechSynthesisUtterance(message);

  speech.lang = "en-IN";
  speech.rate = 0.9;
  speech.pitch = 1;
  speech.volume = 1;

  window.speechSynthesis.speak(speech);
};

export const stopVoice = () => {
  window.speechSynthesis.cancel();
};
