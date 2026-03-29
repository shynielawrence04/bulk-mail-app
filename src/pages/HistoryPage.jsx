import { useEffect, useState } from "react";
import { fetchEmailHistory } from "../services/api";

function HistoryPage() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await fetchEmailHistory();
        setEmails(response.data);
      } catch (error) {
        console.error("Failed to fetch history:", error);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  return (
    <div className="page-stack">
      <section className="mail-card">
        <div className="mail-card-header">
          <h3>Sent Mail</h3>
          <span className="recipient-pill">{emails.length} item(s)</span>
        </div>

        {loading ? (
          <p className="empty-state">Loading sent messages...</p>
        ) : emails.length === 0 ? (
          <p className="empty-state">No sent messages yet.</p>
        ) : (
          <div className="history-list">
            {emails.map((item) => (
              <article className="history-card light" key={item._id}>
                <div className="history-card-top">
                  <div>
                    <h4>{item.subject}</h4>
                    <p className="history-time">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <span
                    className={`status-chip ${
                      item.status === "Success" ? "success" : "error"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="history-block">
                  <span className="history-label">To</span>
                  <p>{item.recipients?.join(", ")}</p>
                </div>

                <div className="history-block">
                  <span className="history-label">Message</span>
                  <p>{item.body}</p>
                </div>

                {item.errorMessage && (
                  <div className="history-block">
                    <span className="history-label">Error</span>
                    <p className="error-message-text">{item.errorMessage}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HistoryPage;