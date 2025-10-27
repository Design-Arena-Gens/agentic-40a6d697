"use client";

import { useMemo, useState } from "react";
import { tourDates } from "@/data/tourDates";

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatMonthYear(date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function getIsoDate(date) {
  return date.toISOString().slice(0, 10);
}

function buildCalendarDays(referenceDate, eventsByDate) {
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startDay = firstDayOfMonth.getDay();
  const totalDays = lastDayOfMonth.getDate();

  const days = [];

  // Days from previous month to fill start of calendar
  for (let i = 0; i < startDay; i += 1) {
    const day = new Date(year, month, i - startDay + 1);
    const iso = getIsoDate(day);
    days.push({
      key: `prev-${iso}`,
      label: day.getDate(),
      iso,
      inCurrentMonth: false,
      hasEvent: Boolean(eventsByDate.get(iso)),
    });
  }

  // Days within current month
  for (let dayNumber = 1; dayNumber <= totalDays; dayNumber += 1) {
    const day = new Date(year, month, dayNumber);
    const iso = getIsoDate(day);
    days.push({
      key: `current-${iso}`,
      label: dayNumber,
      iso,
      inCurrentMonth: true,
      hasEvent: Boolean(eventsByDate.get(iso)),
    });
  }

  // Fill remaining cells to complete rows (up to 42 cells for 6 rows)
  const nextMonthDayCount = 42 - days.length;
  for (let i = 1; i <= nextMonthDayCount; i += 1) {
    const day = new Date(year, month + 1, i);
    const iso = getIsoDate(day);
    days.push({
      key: `next-${iso}`,
      label: day.getDate(),
      iso,
      inCurrentMonth: false,
      hasEvent: Boolean(eventsByDate.get(iso)),
    });
  }

  return days;
}

export default function TourSection() {
  const events = useMemo(
    () =>
      tourDates
        .map((event) => ({
          ...event,
          dateObj: new Date(`${event.date}T00:00:00`),
        }))
        .sort((a, b) => a.dateObj - b.dateObj),
    []
  );

  const eventsByDate = useMemo(() => {
    const map = new Map();
    events.forEach((event) => {
      map.set(getIsoDate(event.dateObj), event);
    });
    return map;
  }, [events]);

  const firstUpcomingEvent = events.find((event) => event.dateObj >= new Date());

  const [viewDate, setViewDate] = useState(
    firstUpcomingEvent ? new Date(firstUpcomingEvent.dateObj) : new Date()
  );
  const [activeEventId, setActiveEventId] = useState(firstUpcomingEvent?.id ?? events[0]?.id ?? null);

  const calendarDays = useMemo(() => buildCalendarDays(viewDate, eventsByDate), [viewDate, eventsByDate]);
  const activeEvent = events.find((event) => event.id === activeEventId) ?? null;

  const handleMonthChange = (direction) => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + direction, 1));
  };

  const handleSelectDay = (iso) => {
    const event = eventsByDate.get(iso);
    if (event) {
      setActiveEventId(event.id);
    }
  };

  return (
    <section id="tour" aria-labelledby="tour-heading" className="tour">
      <div className="tour__inner">
        <div className="tour__intro">
          <p className="section-label">Tour</p>
          <h2 id="tour-heading">Catch Jacob on the Echoes tour</h2>
          <p>
            Explore upcoming dates and secure your spot. Navigate the calendar with the arrow buttons or use the event list below to jump directly to a show.
          </p>
        </div>

        <div className="tour__grid">
          <div className="tour__calendar" role="region" aria-label="Tour calendar">
            <div className="tour__calendar-header">
              <button type="button" onClick={() => handleMonthChange(-1)} aria-label="View previous month">
                &larr;
              </button>
              <h3 aria-live="polite">{formatMonthYear(viewDate)}</h3>
              <button type="button" onClick={() => handleMonthChange(1)} aria-label="View next month">
                &rarr;
              </button>
            </div>
            <div className="tour__weekday" role="row">
              {weekdayLabels.map((label) => (
                <span key={label} role="columnheader">
                  {label}
                </span>
              ))}
            </div>
            <div className="tour__calendar-grid" role="grid" aria-readonly="true">
              {calendarDays.map((day) => {
                const event = eventsByDate.get(day.iso);
                const isSelected = event?.id === activeEventId;

                if (!day.inCurrentMonth) {
                  return (
                    <div
                      key={day.key}
                      className={`tour__day tour__day--faded ${event ? "tour__day--has-event" : ""}`}
                      aria-disabled="true"
                    >
                      <span aria-hidden="true">{day.label}</span>
                    </div>
                  );
                }

                return event ? (
                  <button
                    key={day.key}
                    type="button"
                    className={`tour__day tour__day--event ${isSelected ? "tour__day--selected" : ""}`}
                    onClick={() => handleSelectDay(day.iso)}
                    aria-pressed={isSelected}
                    aria-label={`${formatDate(event.dateObj)} at ${event.venue} in ${event.city}`}
                  >
                    <span aria-hidden="true">{day.label}</span>
                  </button>
                ) : (
                  <div key={day.key} className="tour__day" aria-hidden="true">
                    <span>{day.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="tour__details" role="region" aria-live="polite" aria-label="Selected tour date details">
            {activeEvent ? (
              <div className="tour__card">
                <p className="tour__card-date">{formatDate(activeEvent.dateObj)}</p>
                <h3>{activeEvent.venue}</h3>
                <p className="tour__card-location">{activeEvent.city}</p>
                <a className="btn" href={activeEvent.tickets} target="_blank" rel="noreferrer noopener">
                  Get tickets
                </a>
              </div>
            ) : (
              <p>No events selected.</p>
            )}

            <ul className="tour__list" aria-label="Upcoming tour dates">
              {events.map((event) => (
                <li key={event.id}>
                  <button
                    type="button"
                    className={`tour__list-item ${event.id === activeEventId ? "tour__list-item--active" : ""}`}
                    onClick={() => setActiveEventId(event.id)}
                    aria-pressed={event.id === activeEventId}
                  >
                    <span className="tour__list-date">{formatDate(event.dateObj)}</span>
                    <span className="tour__list-venue">{event.venue}</span>
                    <span className="tour__list-city">{event.city}</span>
                  </button>
                  <a
                    className="tour__list-ticket"
                    href={event.tickets}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Tickets
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
