import React, { useState } from "react";
import "./Services.css";

function Services() {
    const [service, setService] = useState("");
    const [doctor, setDoctor] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");

    const services = [
        "Teeth Whitening",
        "Braces & Alignment",
        "Root Canal",
        "Dental Implants",
        "Cleaning & Checkup",
        "Cosmetic Dentistry",

    ];
    const doctors = ["Dr.Anika Rahman", "Dr.Karim Hossain", "Dr.Farhana Akter"];
    const times = [
  "9:00 AM", "10:30 AM", "11:30 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "4:30 PM","5:00 PM","5:30 PM","6:00 PM","6.30 PM","7:00 PM","7:30 PM"
];

    const confirmBooking = () => {
        alert(
            `Booking Confirmed!\nService: ${service}\nDoctor: ${doctor}\nDate: ${date}\nTime: ${time}`
        );
    };

    return (
        <div className="services-container">
            <h2>Dentist Booking</h2>

            <div className="form-row">
                <div>
                    <label>Service</label>
                    <select value={service} onChange={(e) => setService(e.target.value)}>
                        <option value="">--Select--</option>
                        {services.map((s, i) => (
                            <option key={i}>{s}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label>Doctor</label>
                    <select value={doctor} onChange={(e) => setDoctor(e.target.value)}>
                        <option value="">--Select--</option>
                        {doctors.map((d, i) => (
                            <option key={i}>{d}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="form-row">
                <label>Date</label>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
            </div>

            <h4>Select Time</h4>
            <div className="time-slots">
                {times.map((t) => (
                    <button
                        key={t}
                        className={time === t ? "slot active" : "slot"}
                        onClick={() => setTime(t)}
                    >
                        {t}
                    </button>
                ))}
            </div>

            <button className="confirm-btn" onClick={confirmBooking}>
                Confirm Booking
            </button>
        </div>
    );
}

export default Services;