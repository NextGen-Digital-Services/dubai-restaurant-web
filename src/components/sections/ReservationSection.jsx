import React from 'react';
import useReservationForm from '../../hooks/useReservationForm';
import SectionLabel from '../ui/SectionLabel';
import ContactRow from '../ui/ContactRow';
import Button from '../ui/Button';

export default function ReservationSection() {
  const { fields, handleChange, handleSubmit, submitted, resetForm } = useReservationForm();

  return (
    <section id="reserve" className="reservation-container">
      <style dangerouslySetInnerHTML={{ __html: `
        .reservation-container {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          background-color: var(--color-black);
          box-sizing: border-box;
        }

        .reservation-left-col {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .reservation-description {
          margin-bottom: 40px;
          color: var(--color-white-muted);
          font-size: 0.95rem;
          line-height: 1.85;
        }

        .reservation-contacts-list {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .reservation-right-col {
          background-color: var(--color-charcoal);
          padding: 3rem;
          border: 1px solid rgba(201, 168, 76, 0.1);
          box-sizing: border-box;
        }

        .reservation-form-title {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 300;
          color: var(--color-white);
          margin-bottom: 25px;
          text-align: center;
        }

        .reservation-form-elem {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .reservation-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
        }

        .reservation-input-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .reservation-input-group label {
          font-family: var(--font-body);
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-white-muted);
        }

        .reservation-input-group input,
        .reservation-input-group select,
        .reservation-input-group textarea {
          background-color: var(--color-surface);
          border: 1px solid rgba(248, 245, 238, 0.12);
          color: var(--color-white);
          padding: 15px;
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 300;
          transition: var(--transition-base);
          border-radius: 0;
          box-sizing: border-box;
          width: 100%;
        }

        .reservation-input-group input:focus,
        .reservation-input-group select:focus,
        .reservation-input-group textarea:focus {
          outline: none;
          border-color: var(--color-gold);
          background-color: var(--color-surface-2);
        }

        .reservation-input-group textarea {
          resize: vertical;
          min-height: 100px;
        }

        .reservation-submit-btn-full {
          width: 100%;
          margin-top: 10px;
        }

        .confirm-message-box {
          text-align: center;
          padding: 40px 20px;
        }

        .confirm-title {
          font-family: var(--font-display);
          font-size: 2rem;
          font-style: italic;
          color: var(--color-gold);
          line-height: 1.4;
          margin-bottom: 20px;
        }

        .confirm-details {
          font-family: var(--font-body);
          font-size: 0.9rem;
          color: var(--color-white-muted);
          line-height: 1.7;
          margin-bottom: 35px;
        }

        @media (max-width: 1024px) {
          .reservation-container {
            grid-template-columns: 1fr;
            gap: 60px;
          }
        }

        @media (max-width: 600px) {
          .reservation-form-row {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .reservation-right-col {
            padding: 40px 25px;
          }
        }
      `}} />
      <div className="reservation-left-col">
        <SectionLabel>Reservations</SectionLabel>
        <h2 className="section-title">
          Make a <em>Reservation</em>
        </h2>
        <p className="reservation-description">
          Experience the culinary heritage of Dubai Restaurant. We recommend booking in advance to ensure availability in our main hall or private dining rooms.
        </p>

        <div className="reservation-contacts-list">
          <ContactRow icon="📞" label="Phone" value="+971 50 000 0000" />
          <ContactRow icon="📍" label="Address" value="Downtown Dubai, near Burj Khalifa" />
          <ContactRow 
            icon="🕐" 
            label="Hours" 
            value={
              <>
                Daily 12PM–1AM <br />
                Friday Brunch 1–5PM
              </>
            } 
          />
          <ContactRow icon="✉" label="Email" value="reservations@dubairestaurant.ae" />
        </div>
      </div>

      <div className="reservation-right-col">
        {submitted ? (
          <div className="confirm-message-box">
            <div className="confirm-title">
              Thank you, {fields.firstName}. Your table for {fields.guests} is <em>reserved</em>.
            </div>
            <div className="confirm-details">
              We look forward to welcoming you on {fields.date} at {fields.time}. A confirmation summary has been sent to {fields.email}.
            </div>
            <Button variant="primary" onClick={resetForm}>
              Book Another Table
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="reservation-form-elem">
            <h3 className="reservation-form-title">Reserve Your Table</h3>
            
            <div className="reservation-form-row">
              <div className="reservation-input-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  value={fields.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                />
              </div>
              <div className="reservation-input-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  value={fields.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                />
              </div>
            </div>

            <div className="reservation-form-row">
              <div className="reservation-input-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={fields.phone}
                  onChange={handleChange}
                  placeholder="+971 50 000 0000"
                />
              </div>
              <div className="reservation-input-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={fields.email}
                  onChange={handleChange}
                  placeholder="email@example.com"
                />
              </div>
            </div>

            <div className="reservation-form-row">
              <div className="reservation-input-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  value={fields.date}
                  onChange={handleChange}
                />
              </div>
              <div className="reservation-input-group">
                <label htmlFor="time">Time</label>
                <select
                  id="time"
                  name="time"
                  value={fields.time}
                  onChange={handleChange}
                >
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="12:30 PM">12:30 PM</option>
                  <option value="1:00 PM">1:00 PM</option>
                  <option value="1:30 PM">1:30 PM</option>
                  <option value="2:00 PM">2:00 PM</option>
                  <option value="2:30 PM">2:30 PM</option>
                  <option value="6:00 PM">6:00 PM</option>
                  <option value="6:30 PM">6:30 PM</option>
                  <option value="7:00 PM">7:00 PM</option>
                  <option value="7:30 PM">7:30 PM</option>
                  <option value="8:00 PM">8:00 PM</option>
                  <option value="8:30 PM">8:30 PM</option>
                  <option value="9:00 PM">9:00 PM</option>
                  <option value="9:30 PM">9:30 PM</option>
                  <option value="10:00 PM">10:00 PM</option>
                  <option value="10:30 PM">10:30 PM</option>
                  <option value="11:00 PM">11:00 PM</option>
                  <option value="11:30 PM">11:30 PM</option>
                </select>
              </div>
            </div>

            <div className="reservation-form-row">
              <div className="reservation-input-group">
                <label htmlFor="guests">Guests</label>
                <select
                  id="guests"
                  name="guests"
                  value={fields.guests}
                  onChange={handleChange}
                >
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="3 Guests">3 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="5 Guests">5 Guests</option>
                  <option value="6 Guests">6 Guests</option>
                  <option value="7 Guests">7 Guests</option>
                  <option value="8+ Guests">8+ Guests</option>
                </select>
              </div>
              <div className="reservation-input-group">
                <label htmlFor="occasion">Occasion</label>
                <select
                  id="occasion"
                  name="occasion"
                  value={fields.occasion}
                  onChange={handleChange}
                >
                  <option value="None">None</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Business Dinner">Business Dinner</option>
                  <option value="Date Night">Date Night</option>
                  <option value="Family Gathering">Family Gathering</option>
                  <option value="Special Celebration">Special Celebration</option>
                </select>
              </div>
            </div>

            <div className="reservation-input-group">
              <label htmlFor="specialRequests">Special Requests</label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={fields.specialRequests}
                onChange={handleChange}
                placeholder="Any dietary restrictions, seat preferences, or celebration notes..."
              ></textarea>
            </div>

            <div className="reservation-submit-btn-full">
              <Button variant="primary" style={{ width: '100%', letterSpacing: '0.25em' }}>
                Confirm Reservation
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
