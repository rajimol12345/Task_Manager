import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import "./Calendar.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Calendar = () => {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentEventId, setCurrentEventId] = useState(null);
  const [actionMenuEvent, setActionMenuEvent] = useState(null);

  const [formData, setFormData] = useState({ title: "", date: "" });

  // Load events from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("calendarEvents");
    if (saved) {
      setEvents(JSON.parse(saved));
    }
  }, []);

  // Save events to LocalStorage whenever changed
  const saveToLocalStorage = (data) => {
    localStorage.setItem("calendarEvents", JSON.stringify(data));
  };

  // Handle Add / Edit Event
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.date)
      return toast.warn("Please fill all fields");

    if (isEditing) {
      const updatedEvents = events.map((ev) =>
        ev.id === currentEventId
          ? { id: currentEventId, title: formData.title, date: formData.date }
          : ev
      );
      setEvents(updatedEvents);
      saveToLocalStorage(updatedEvents);
      toast.success("Event updated successfully!");
    } else {
      const newEvent = {
        id: Date.now().toString(),
        title: formData.title,
        date: formData.date,
      };
      const updatedEvents = [...events, newEvent];
      setEvents(updatedEvents);
      saveToLocalStorage(updatedEvents);
      toast.success("Event added successfully!");
    }

    setFormData({ title: "", date: "" });
    setShowForm(false);
    setIsEditing(false);
    setCurrentEventId(null);
  };

  // Open Action Menu
  const handleEventClick = (clickInfo) => {
    setActionMenuEvent({
      id: clickInfo.event.id,
      title: clickInfo.event.title,
      date: clickInfo.event.startStr,
      x: clickInfo.jsEvent.pageX,
      y: clickInfo.jsEvent.pageY,
    });
  };

  // Start Editing
  const startEdit = () => {
    setIsEditing(true);
    setShowForm(true);
    setFormData({
      title: actionMenuEvent.title,
      date: actionMenuEvent.date,
    });
    setCurrentEventId(actionMenuEvent.id);
    setActionMenuEvent(null);
  };

  // Delete Event
  const deleteEvent = () => {
    const updatedEvents = events.filter((ev) => ev.id !== actionMenuEvent.id);
    setEvents(updatedEvents);
    saveToLocalStorage(updatedEvents);
    toast.success("Event deleted");
    setActionMenuEvent(null);
  };

  return (
    <div className="calendar-wrapper">
      <ToastContainer position="bottom-right" autoClose={2000} />

      <div className="calendar-header">
        <button
          onClick={() => {
            setShowForm(!showForm);
            setIsEditing(false);
            setFormData({ title: "", date: "" });
          }}
          className="add-event-btn"
        >
          {showForm ? "Cancel" : "Add Event"}
        </button>

        {showForm && (
          <form onSubmit={handleSubmit} className="event-form">
            <input
              type="text"
              placeholder="Event Title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />

            <input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />

            <button type="submit">
              {isEditing ? "Update Event" : "Save Event"}
            </button>
          </form>
        )}
      </div>

      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        events={events}
        eventClick={handleEventClick}
        selectable={true}
      />

      {actionMenuEvent && (
        <div
          className="event-action-menu"
          style={{ top: actionMenuEvent.y, left: actionMenuEvent.x }}
        >
          <button onClick={startEdit}>Edit</button>
          <button onClick={deleteEvent}>Delete</button>
          <button onClick={() => setActionMenuEvent(null)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default Calendar;
