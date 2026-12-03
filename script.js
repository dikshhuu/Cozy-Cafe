// ========================================
// COZY CAFE RESERVATION SYSTEM
// ========================================


// Get the reservation date input
const dateInput = document.getElementById("date");


// Set today's date as the minimum reservation date
function setMinimumDate() {

    if (!dateInput) {
        return;
    }

    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localDate;
}

setMinimumDate();


// Get the reservation form
const reservationForm = document.getElementById("reservationForm");


// Handle reservation form submission
if (reservationForm) {

    reservationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Collect information from the form
        const reservation = {

            name: document.getElementById("name").value.trim(),

            email: document.getElementById("email").value.trim(),

            phone: document.getElementById("phone").value.trim(),

            date: document.getElementById("date").value,

            time: document.getElementById("time").value,

            guests: document.getElementById("guests").value,

            requests: document.getElementById("requests").value.trim(),

            savedAt: new Date().toISOString()
        };


        // Get previously saved reservations
        let reservations = [];

        try {

            reservations = JSON.parse(
                localStorage.getItem("cozyCafeReservations") || "[]"
            );

            if (!Array.isArray(reservations)) {
                reservations = [];
            }

        } catch (error) {

            reservations = [];

        }


        // Add the new reservation
        reservations.push(reservation);


        // Save reservations in browser storage
        try {

            localStorage.setItem(
                "cozyCafeReservations",
                JSON.stringify(reservations)
            );

        } catch (error) {

            document.getElementById("confirmation").textContent =
                "Sorry, your reservation could not be saved in this browser.";

            return;
        }


        // Show confirmation message
        document.getElementById("confirmation").textContent =
            "Thank you, " + reservation.name +
            "! Your demo reservation has been saved.";


        // Clear the form
        reservationForm.reset();

        // Set the minimum date again
        setMinimumDate();

    });

}