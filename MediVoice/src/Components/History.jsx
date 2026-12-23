
import { CheckCircle, Clock, XCircle } from "lucide-react";

function History({ history }) {

  return (
    <div className="page">

      <h1>Medicine History</h1>

      <p>Track your previous medicine reminders.</p>

      {history.length === 0 ? (
        <div className="empty-state">
          <h2>No history available</h2>
          <p>Your medicine records will appear here.</p>
        </div>
      ) : (

        <div className="history-table">

          <table>

            <thead>
              <tr>
                <th>Medicine</th>
                <th>Dosage</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {[...history]
                .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
                .map((item) => (

                  <tr key={item.id}>

                    <td>{item.medicineName}</td>

                    <td>{item.dosage}</td>

                    <td>{item.date}</td>

                    <td>{item.scheduledTime}</td>

                    <td>

                      {item.status === "Taken" ? (
                        <span className="history-taken">
                          <CheckCircle size={15} /> Taken
                        </span>
                      ) : item.status === "Missed" ? (
                        <span className="history-missed">
                          <XCircle size={15} /> Missed
                        </span>
                      ) : (
                        <span className="history-pending">
                          <Clock size={15} /> {item.status}
                        </span>
                      )}

                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default History;
