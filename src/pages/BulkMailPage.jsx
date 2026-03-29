import { useMemo, useState } from "react";
import { sendBulkEmail } from "../services/api";

function BulkMailPage() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [recipients, setRecipients] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("");
  const [loading, setLoading] = useState(false);

  const recipientList = useMemo(() => {
    return recipients
      .split(/[\n,]+/)
      .map((email) => email.trim())
      .filter((email) => email !== "");
  }, [recipients]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!subject.trim() || !body.trim() || recipientList.length === 0) {
      setStatusMessage("Please enter recipients, subject, and message.");
      setStatusType("error");
      return;
    }

    try {
      setLoading(true);
      setStatusMessage("");
      setStatusType("");

      const response = await sendBulkEmail({
        subject,
        body,
        recipients: recipientList,
      });

      setStatusMessage(response.data.message || "Message sent successfully.");
      setStatusType("success");
      setSubject("");
      setBody("");
      setRecipients("");
    } catch (error) {
      setStatusMessage(
        error.response?.data?.message || "Failed to send email."
      );
      setStatusType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-stack">
      <section className="hero-panel light-hero">
        <div>
          <p className="hero-kicker">Compose Email</p>
          <h2>New Message</h2>
          <p className="hero-copy">
            Create and send a message to one or more recipients from a clean
            email workspace.
          </p>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span>Recipients</span>
            <strong>{recipientList.length}</strong>
          </div>
          <div className="hero-stat">
            <span>Status</span>
            <strong>{loading ? "Sending" : "Ready"}</strong>
          </div>
        </div>
      </section>

      <section className="mail-card">
        <div className="mail-card-header">
          <h3>New Message</h3>
          <span className="recipient-pill">{recipientList.length} recipient(s)</span>
        </div>

        <form onSubmit={handleSubmit} className="mail-form">
          <div className="input-group">
            <label htmlFor="to">To</label>
            <textarea
              id="to"
              rows="2"
              placeholder="name@example.com, another@example.com"
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
            />
            <small>Separate email addresses with commas or new lines.</small>
          </div>

          <div className="input-group">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              type="text"
              placeholder="Enter subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="6"
              placeholder="Write your message..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          <div className="action-row">
            <button className="send-btn" type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send"}
            </button>
          </div>
        </form>

        {statusMessage && (
          <div className={`alert-box ${statusType}`}>{statusMessage}</div>
        )}
      </section>
    </div>
  );
}

export default BulkMailPage;