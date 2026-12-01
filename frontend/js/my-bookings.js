async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();

  if (bookings.length === 0) {
    container.innerHTML = "<p>No current bookings.</p>";
    return;
  }

  let html = "";

  for (const booking of bookings) {
    const room = await getRoomById(booking.roomId);

    html += `
      <div class="booking-item">
        <h3>${room ? room.name : booking.roomId}</h3>
        <p>Club: ${booking.clubName}</p>
        <p>Date: ${booking.date}</p>
        <p>Time: ${booking.startTime} - ${booking.endTime}</p>
        <p>Purpose: ${booking.purpose}</p>
        <button data-id="${booking.id}">Cancel</button>
      </div>
    `;
  }

  container.innerHTML = html;

  const buttons = container.querySelectorAll("button");

  for (const button of buttons) {
    button.addEventListener("click", () => {
      handleCancelClick(button.dataset.id);
    });
  }
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);