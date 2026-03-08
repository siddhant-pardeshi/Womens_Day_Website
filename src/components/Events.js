import React from 'react';

const Events = () => {
  const eventsList = [
    {
      title: "Women in Tech Summit",
      date: "March 8, 2026 • 10:00 AM",
      location: "Virtual Event",
      description: "A panel discussion with industry leaders on closing the gender gap in technology."
    },
    {
      title: "Rights & Justice Rally",
      date: "March 8, 2026 • 2:00 PM",
      location: "City Square Park",
      description: "A peaceful march advocating for equal pay, legal protections, and bodily autonomy."
    },
    {
      title: "Give to Gain Mentorship Mixer",
      date: "March 10, 2026 • 6:00 PM",
      location: "Innovation Hub",
      description: "Connect with mentors and mentees to share resources and build professional networks."
    }
  ];

  return (
    <section id="events" className="events-section">
      <div className="container">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '40px' }}>Upcoming Events</h2>
        <div className="events-grid">
          {eventsList.map((event, index) => (
            <div key={index} className="event-card">
              <h3>{event.title}</h3>
              <div className="event-detail">
                <span>📅</span> {event.date}
              </div>
              <div className="event-detail">
                <span>📍</span> {event.location}
              </div>
              <p>{event.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;