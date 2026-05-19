import React from "react";
import "../styles/ConsultationList.css";

function ConsultationList({ consultations = [], onCancel, cancelError }) {
    return (
        <div className="cl-wrapper">

            <div className="cl-header">
                <span className="cl-icon">🗓</span>
                <h3 className="cl-title">Upcoming Consultations</h3>
                <span className="cl-count">{consultations.length}</span>
            </div>

            {cancelError && (
                <p className="cl-cancel-error">{cancelError}</p>
            )}

            {consultations.length === 0 ? (
                <div className="cl-empty">
                    <span className="cl-empty-icon">📭</span>
                    <p>No consultations created yet.</p>
                    <p className="cl-empty-sub">Click any date on the calendar to get started.</p>
                </div>
            ) : (
                <ul className="cl-list">
                    {consultations.map((c, i) => (
                        <li key={i} className="cl-item">

                            <div className="cl-badge">
                                {String(i + 1).padStart(2, "0")}
                            </div>

                            <div className="cl-info">
                                <span className="cl-course">{c.CourseCode}</span>
                                <span className="cl-lecture">Lecture ID: {c.LectureID}</span>
                                <span className="cl-datetime">
                                    📅 {c.ConsultationDate} &nbsp;|&nbsp; 🕐 {c.ConsultationTime}
                                </span>
                            </div>

                            <button
                                className="cl-btn-cancel"
                                onClick={() => onCancel(c)}
                                aria-label={`Cancel consultation for ${c.CourseCode}`}
                            >
                                Cancel
                            </button>

                        </li>
                    ))}
                </ul>
            )}

        </div>
    );
}

export default ConsultationList;
