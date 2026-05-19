import React, { useState, useEffect} from "react";
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from "@fullcalendar/interaction";
import Modal from "react-modal";
import axios from "axios";

import BookingModal from "./BookingModal";
import ConsultationList from "./ConsultationList";
import "../styles/Calendar.css";


Modal.setAppElement('#root');

function Calendar(){

    const [modalOpen, setModalOpen] = useState(false);
    const [consultations, setConsultations] = useState([]);
    const [formError, setFormError]  = useState("");
    const [cancelError, setCancelError] = useState("");
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        lectureId:  "",
        courseCode: "",
        date:       "",
        time:       ""
    });

    const user = JSON.parse(localStorage.getItem("user"));
    const loggedInLectureId = user?.LectureID;

    useEffect(() => {

        fetchConsultations();

    }, []);

    const fetchConsultations = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await axios.get(
                `http://localhost:5000/api/lecture/view/${loggedInLectureId}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const data = response?.data?.data;
            setConsultations(Array.isArray(data) ? data : []);

        } catch (error) {

            console.error("Failed to fetch consultations:", error);
            setConsultations([]);
        }
    };

    const formatDate = (dateStr) => dateStr ? dateStr.split("T")[0] : dateStr;

    const handleDateClick = (info) => { // we are handling what happens when the user clicks on the date

        setForm({
            lectureId:  loggedInLectureId || "",
            courseCode: "",
            date:       formatDate(info.dateStr),
            time:       ""
        });

        setFormError("");
        setModalOpen(true);
    };

    const handleChange = (e) => {// from here we are handling what happens the creation of the consultation

        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleCreate = async () => {

        if (!form.lectureId || !form.courseCode || !form.date || !form.time) {

            setFormError("Please fill in all fields.");
            return;
        };

    setLoading(true);
    setFormError("");

    try {
            const token = localStorage.getItem("token");
            await axios.post(
                "http://localhost:5000/api/lecture/create",
                {
                    LectureID:        form.lectureId,
                    CourseCode:       form.courseCode,
                    ConsultationDate: formatDate(form.date),
                    ConsultationTime: form.time
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setModalOpen(false);
            fetchConsultations();

        } catch (error) {

            const msg = error.response?.data?.message || "Failed to create consultation.";
            setFormError(msg);

        } finally {

            setLoading(false);
        }
    };

    //Handling what happens when a user cancels a consultation
    const handleCancel = async (consultation) => {

        setCancelError("");

        try {

            const token = localStorage.getItem("token");

            await axios.post(
                "http://localhost:5000/api/lecture/cancel",
                {
                    LectureID:        consultation.LectureID,
                    ConsultationDate: formatDate(consultation.ConsultationDate),
                    ConsultationTime: consultation.ConsultationTime
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            fetchConsultations();

        } catch (error) {

            const msg = error.response?.data?.message || "Failed to cancel consultation.";
            setCancelError(msg);
        }
    };

    // calendar events dots
    const events = Array.isArray(consultations) ? consultations.map((c) => ({
        title: `${c.LectureID} - ${c.CourseCode}`,
        date:  c.ConsultationDate
    })) : [];

    return (
        <section className="cal-wrapper">

            <div className="cal-fc-container">

                <FullCalendar
                    plugins={[dayGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    dateClick={handleDateClick}
                    events={events}
                    height="auto"
                />

            </div>

            <BookingModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                form={form}
                onChange={handleChange}
                onCreate={handleCreate}
                loading={loading}
                formError={formError}
            />

            <ConsultationList
                consultations={consultations}
                onCancel={handleCancel}
                cancelError={cancelError}
            />

        </section>
    );

}

export default Calendar;