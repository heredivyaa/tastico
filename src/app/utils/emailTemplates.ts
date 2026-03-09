export function getBookingConfirmationEmail(booking: any, user: any) {
    const primaryColor = "#72221A"; // Deep Burgundy
    const secondaryColor = "#F9F5F2"; // Soft beige/white
    const textColor = "#333333";
    const lightText = "#666666";

    const dateStr = new Date(booking.bookingDate).toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    const startTimeStr = new Date(booking.startTime).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
    });

    const endTimeStr = new Date(booking.endTime).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
    });

    const statusLabel = booking.status === "PAYMENT_PENDING" ? "Received (Payment Pending)" : "Confirmed";
    const headerTitle = booking.status === "PAYMENT_PENDING" ? "Booking Received" : "Booking Confirmed";

    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${headerTitle} - Tastico</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap');
        body {
          font-family: 'Outfit', 'Segoe UI', sans-serif;
          line-height: 1.6;
          color: ${textColor};
          margin: 0;
          padding: 0;
          background-color: #f8f9fa;
        }
        .container {
          max-width: 600px;
          margin: 40px auto;
          background: #ffffff;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.08);
        }
        .header {
          background: ${primaryColor};
          background: linear-gradient(135deg, #8a2b22 0%, ${primaryColor} 100%);
          padding: 60px 40px;
          text-align: center;
          color: #ffffff;
        }
        .header h1 {
          margin: 0;
          font-size: 32px;
          font-weight: 700;
          letter-spacing: 4px;
          text-transform: uppercase;
        }
        .header p {
          margin: 10px 0 0;
          font-weight: 300;
          opacity: 0.9;
          letter-spacing: 1px;
        }
        .content {
          padding: 40px;
        }
        .welcome-text {
          font-size: 20px;
          margin-bottom: 30px;
          text-align: center;
          color: #1a1a1a;
        }
        .status-badge {
          display: inline-block;
          padding: 8px 20px;
          background: #f0f7f0;
          color: #2d6a4f;
          border-radius: 100px;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 20px;
        }
        .booking-card {
          background: #fcfaf8;
          border: 1px solid #f1ece7;
          border-radius: 20px;
          padding: 30px;
          margin-bottom: 30px;
        }
        .info-grid {
          width: 100%;
          border-collapse: collapse;
        }
        .info-row td {
          padding: 12px 0;
          border-bottom: 1px solid #f1ece7;
        }
        .info-row:last-child td {
          border-bottom: none;
        }
        .label {
          color: ${lightText};
          font-size: 14px;
          font-weight: 400;
        }
        .value {
          text-align: right;
          font-weight: 600;
          color: #1a1a1a;
        }
        .total-banner {
          background: #1a1a1a;
          color: #ffffff;
          border-radius: 16px;
          padding: 25px;
          text-align: center;
          margin-top: 20px;
        }
        .price {
          font-size: 32px;
          font-weight: 700;
          color: #e9c46a;
          margin-top: 5px;
        }
        .footer {
          padding: 40px;
          text-align: center;
          font-size: 13px;
          color: ${lightText};
          background: #fafafa;
          border-top: 1px solid #eee;
        }
        .btn {
          display: inline-block;
          padding: 16px 40px;
          background: ${primaryColor};
          color: #ffffff !important;
          text-decoration: none;
          border-radius: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
          box-shadow: 0 10px 20px rgba(114, 34, 26, 0.2);
        }
        .social-links {
          margin: 20px 0;
        }
        .social-links a {
          margin: 0 10px;
          color: ${primaryColor};
          text-decoration: none;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>TASTICO</h1>
          <p>ELEVATING EVERY OCCASION</p>
        </div>
        <div class="content">
          <div style="text-align: center;">
            <div class="status-badge">${statusLabel}</div>
          </div>
          <div class="welcome-text">
            Hello ${user.name},<br>
            <span style="font-size: 16px; color: ${lightText};">We've successfully received your booking request!</span>
          </div>
          
          <div class="booking-card">
            <div style="text-align: center; margin-bottom: 25px;">
              <div style="font-size: 12px; color: ${lightText}; letter-spacing: 2px;">BOOKING ID</div>
              <div style="font-size: 20px; font-weight: 700; color: ${primaryColor};">#${booking.id.toString().slice(-8).toUpperCase()}</div>
            </div>

            <table class="info-grid">
              <tr class="info-row">
                <td class="label">Service Category</td>
                <td class="value">${booking.serviceCategory}</td>
              </tr>
              <tr class="info-row">
                <td class="label">Event Date</td>
                <td class="value">${dateStr}</td>
              </tr>
              <tr class="info-row">
                <td class="label">Time Slot</td>
                <td class="value">${startTimeStr} - ${endTimeStr}</td>
              </tr>
              <tr class="info-row">
                <td class="label">Total Guests</td>
                <td class="value">${booking.guestCount} People</td>
              </tr>
              <tr class="info-row">
                <td class="label">Location</td>
                <td class="value">${booking.addressLine1}</td>
              </tr>
            </table>
          </div>

          <div class="total-banner">
            <div style="font-size: 12px; opacity: 0.7; text-transform: uppercase; letter-spacing: 1px;">Amount Summary</div>
            <div class="price">₹${booking.totalAmount}</div>
          </div>

          <div style="text-align: center; margin-top: 40px;">
            <p style="margin-bottom: 25px; color: ${lightText};">Track your booking status or make changes from your dashboard.</p>
            <a href="https://tastico.in/dashboard/bookings" class="btn">View My Bookings</a>
          </div>
        </div>
        <div class="footer">
          <div class="social-links">
            <a href="#">Instagram</a> • <a href="#">Facebook</a> • <a href="#">Twitter</a>
          </div>
          <p>&copy; ${new Date().getFullYear()} Tastico India. All rights reserved.</p>
          <p style="margin-top: 10px; opacity: 0.6;">You received this email because you made a booking on Tastico.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
