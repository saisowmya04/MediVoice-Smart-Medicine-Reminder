import { useState, useEffect, useCallback } from "react";

import AddMedicine from "./Components/AddMedicine";
import Navbar from "./Components/Navbar";
import Dashboard from "./Components/Dashboard";
import MedicineList from "./Components/MedicineList";
import Reminder from "./Components/Reminder";
import History from "./Components/History";
import Register from "./Components/Register";
import Login from "./Components/Login";

import {
    getMedicines,
    deleteMedicine,
    updateMedicine,
    getHistory,
    saveHistory,
    updateHistory
} from "./Services/medicineService";

import {
    checkMedicineReminders
} from "./Utils/reminderScheduler";

import {
    requestNotificationPermission,
    showNotification
} from "./Utils/notification";

import { speakReminder } from "./Utils/voiceReminder";

import "./App.css";

function App() {

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user"));
        } catch {
            return null;
        }
    });

    const [page, setPage] = useState(
        user ? "Dashboard" : "Login"
    );

    const [medicines, setMedicines] = useState([]);

    const [history, setHistory] = useState([]);

    const [currentReminder, setCurrentReminder] = useState(null);

    const [loading, setLoading] = useState(false);

    const [alertEnabled, setAlertEnabled] = useState(
        "Notification" in window &&
        Notification.permission === "granted"
    );


    // LOAD USER DATA
    const loadData = useCallback(async () => {

        if (!user) return;

        try {

            const [medicineData, historyData] =
                await Promise.all([
                    getMedicines(user.id),
                    getHistory(user.id)
                ]);

            setMedicines(medicineData);
            setHistory(historyData);

        } catch (error) {

            console.error("Error loading data:", error);

        } finally {

            setLoading(false);

        }

    }, [user]);


    // LOGIN
    const handleLogin = (loggedInUser) => {

        localStorage.setItem(
            "user",
            JSON.stringify(loggedInUser)
        );

        setUser(loggedInUser);

        setPage("Dashboard");

        setMedicines([]);
        setHistory([]);

    };


    // LOGOUT
    const handleLogout = () => {

        localStorage.removeItem("user");

        setUser(null);

        setMedicines([]);
        setHistory([]);

        setCurrentReminder(null);

        setPage("Login");

    };


    // LOAD DATA AFTER LOGIN
    useEffect(() => {

        if (!user) {
            setMedicines([]);
            setHistory([]);
            setLoading(false);
            return;
        }

        setLoading(true);

        loadData();

        const interval = setInterval(loadData, 30000);

        return () => clearInterval(interval);

    }, [user, loadData]);


    // ENABLE NOTIFICATIONS
    const enableAlerts = async () => {

        const permission =
            await requestNotificationPermission();

        setAlertEnabled(permission);

        if (permission) {
            alert("Medicine notifications enabled!");
        } else {
            alert("Please enable notifications in browser settings.");
        }

    };


    // TRIGGER REMINDER
    const triggerReminder = useCallback(async (medicine) => {

        if (!user) return;

        try {

            const today = new Date();

            const date = [
                today.getFullYear(),
                String(today.getMonth() + 1).padStart(2, "0"),
                String(today.getDate()).padStart(2, "0")
            ].join("-");

            const record = await saveHistory({

                userId: user.id,

                medicineId: medicine.id,

                medicineName: medicine.name,

                dosage: medicine.dosage,

                scheduledTime: medicine.time,

                date: date,

                status: "Pending",

                createdAt: new Date().toISOString()

            });

            setCurrentReminder({
                medicine,
                historyId: record.id
            });

            speakReminder(medicine);

            showNotification(medicine);

            await loadData();

        } catch (error) {

            console.error("Reminder error:", error);

        }

    }, [user, loadData]);


    // CHECK REMINDERS
    useEffect(() => {

        if (!user) return;

        const check = () => {

            checkMedicineReminders(
                medicines,
                triggerReminder
            );

        };

        check();

        const interval = setInterval(check, 1000);

        return () => clearInterval(interval);

    }, [user, medicines, triggerReminder]);


    // DELETE MEDICINE
    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this medicine?"
        );

        if (!confirmed) return;

        try {

            await deleteMedicine(id);

            await loadData();

            alert("Medicine deleted successfully!");

        } catch (error) {

            alert("Unable to delete medicine.");

        }

    };


    // ENABLE / DISABLE MEDICINE
    const handleToggle = async (medicine) => {

        try {

            await updateMedicine(medicine.id, {
                active: !medicine.active
            });

            await loadData();

        } catch (error) {

            alert("Unable to update medicine.");

        }

    };


    // REMINDER ACTION
    const handleReminderAction = async (status) => {

        if (!currentReminder) return;

        try {

            const { medicine, historyId } = currentReminder;

            if (status === "Snoozed") {

                await updateHistory(historyId, {
                    status: "Snoozed"
                });

                setCurrentReminder(null);

                window.setTimeout(async () => {

                    if (!user) return;

                    try {

                        await updateHistory(historyId, {
                            status: "Pending"
                        });

                        setCurrentReminder({
                            medicine,
                            historyId
                        });

                        speakReminder(medicine);

                        showNotification(medicine);

                    } catch (error) {

                        console.error("Snooze error:", error);

                    }

                }, 5 * 60 * 1000);

            } else {

                await updateHistory(historyId, {
                    status
                });

                setCurrentReminder(null);

                await loadData();

            }

        } catch (error) {

            console.error("Unable to update reminder:", error);

        }

    };


    // AUTHENTICATION PAGES
    if (!user) {

        return (

            <div className="app-container">

                <Navbar
                    page={page}
                    setPage={setPage}
                    user={null}
                />

                <main className="main-content">

                    {page === "Register" && (
                        <Register setPage={setPage} />
                    )}

                    {page === "Login" && (
                        <Login
                            setPage={setPage}
                            onLogin={handleLogin}
                        />
                    )}

                </main>

            </div>

        );

    }


    if (loading) {

        return (
            <div className="loading">
                Loading MediVoice...
            </div>
        );

    }


    // MAIN APPLICATION
    return (

        <div className="app-container">

            <Navbar
                page={page}
                setPage={setPage}
                user={user}
                onLogout={handleLogout}
            />

            <main className="main-content">

                <div className="topbar">

                    <span>
                        Smart Medicine Management System
                    </span>

                    <button
                        className={
                            alertEnabled
                                ? "enabled-btn"
                                : "primary-btn"
                        }
                        onClick={enableAlerts}
                    >
                        {alertEnabled
                            ? "Notifications Enabled"
                            : "Enable Notifications"}
                    </button>

                </div>


                {page === "Dashboard" && (

                    <Dashboard
                        medicines={medicines}
                        history={history}
                        setPage={setPage}
                    />

                )}


                {page === "Add Medicine" && (

                    <AddMedicine
                        onMedicineAdded={loadData}
                    />

                )}


                {page === "Medicines" && (

                    <MedicineList
                        medicines={medicines}
                        onDelete={handleDelete}
                        onToggle={handleToggle}
                    />

                )}


                {page === "History" && (

                    <History history={history} />

                )}

            </main>


            {currentReminder && (

                <Reminder
                    medicine={currentReminder.medicine}
                    onAction={handleReminderAction}
                    onClose={() => setCurrentReminder(null)}
                />

            )}

        </div>

    );

}

export default App;