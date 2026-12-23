import { useEffect } from "react";

import {
    Volume2,
    CheckCircle,
    Clock,
    X,
    Pill
} from "lucide-react";

import {
    speakReminder,
    stopVoice
} from "../Utils/voiceReminder";

function Reminder({ medicine, onAction, onClose }) {

    useEffect(() => {

        if (medicine) {
            speakReminder(medicine);
        }

        return () => stopVoice();

    }, [medicine]);

    if (!medicine) return null;

    return (

        <div className="modal-overlay">

            <div className="reminder-modal">

                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    <X />
                </button>

                <Volume2 size={45} className="voice-icon" />

                <h1>It's Medicine Time!</h1>

                <p>Please take your scheduled medicine.</p>

                <div className="reminder-pill">
                    <Pill size={45} />
                </div>

                <h2>{medicine.name}</h2>

                <h3>{medicine.dosage}</h3>

                <p>Time: {medicine.time}</p>

                <p>Instructions: {medicine.instructions}</p>

                <div className="reminder-actions">

                    <button
                        className="taken-btn"
                        onClick={() => onAction("Taken")}
                    >
                        <CheckCircle size={17} />
                        Taken
                    </button>

                    <button
                        className="snooze-btn"
                        onClick={() => onAction("Snoozed")}
                    >
                        <Clock size={17} />
                        Snooze 5 min
                    </button>

                </div>

                <button
                    className="missed-btn"
                    onClick={() => onAction("Missed")}
                >
                    Mark as Missed
                </button>

            </div>

        </div>

    );

}

export default Reminder;