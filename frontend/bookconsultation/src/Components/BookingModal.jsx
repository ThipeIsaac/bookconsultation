import React from "react";
import Modal from "react-modal";
import "../styles/BookingModal.css";

function BookingModal({isOpen, onClose, form, onChange, onCreate, loading, formError }){

    return(

        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            contentLabel="Book Consultation"
            className="bm-modal"
            overlayClassName="bm-overlay"
        >

            <div className="bm-header">
                <div className="bm-header-left">
                    <span className="bm-icon">📅</span>
                    <h2 className="bm-title">Create a Consultation</h2>
                </div>
                <button className="bm-close" onClick={onClose} aria-label="Close">✕</button>
            </div>

            <div className="bm-divider" />

            <div className="bm-body">

                <div className="bm-field">
                    <label className="bm-label">Lecture ID</label>
                    <input
                        className="bm-input"
                        type="text"
                        name="lectureId"
                        placeholder="e.g. LEC001"
                        value={form.lectureId}
                        onChange={onChange}
                    />
                </div>

                <div className="bm-field">
                    <label className="bm-label">Course Code</label>
                    <input
                        className="bm-input"
                        type="text"
                        name="courseCode"
                        placeholder="e.g. CS301"
                        value={form.courseCode}
                        onChange={onChange}
                    />
                </div>

                <div className="bm-row">
                    <div className="bm-field">
                        <label className="bm-label">Date</label>
                        <input
                            className="bm-input"
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={onChange}
                        />
                    </div>

                    <div className="bm-field">
                        <label className="bm-label">Time</label>
                        <input
                            className="bm-input"
                            type="time"
                            name="time"
                            value={form.time}
                            onChange={onChange}
                        />
                    </div>
                </div>

                {formError && (
                    <p className="bm-error">{formError}</p>
                )}

            </div>

            <div className="bm-footer">
                <button className="bm-btn-cancel" onClick={onClose} disabled={loading}>
                    Cancel
                </button>
                <button className="bm-btn-create" onClick={onCreate} disabled={loading}>
                    {loading ? "Creating..." : "Create"}
                </button>
            </div>

        </Modal>

    );

}

export default BookingModal;