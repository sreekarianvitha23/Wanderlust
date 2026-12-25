
const bookingCheckIn = document.getElementById("bookingCheckIn");
const bookingCheckOut = document.getElementById("bookingCheckOut");
const bookingGuests = document.getElementById("bookingGuests");
const estimatedPrice = document.getElementById("estimatedPrice");

if (bookingCheckIn && bookingCheckOut) {

    // Get today's local date
    function getLocalToday() {
        const today = new Date();

        return [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");
    }

    const localToday = getLocalToday();

    // Prevent selecting past dates
    bookingCheckIn.min = localToday;
    bookingCheckOut.min = localToday;

    // Calculate estimated price
    function calculatePrice() {
        if (!bookingCheckIn.value || !bookingCheckOut.value) {
            estimatedPrice.textContent = "0";
            return;
        }

        const start = new Date(bookingCheckIn.value + "T00:00:00");
        const end = new Date(bookingCheckOut.value + "T00:00:00");

        const nights = (end - start) / (1000 * 60 * 60 * 24);

        if (nights <= 0) {
            estimatedPrice.textContent = "0";
            return;
        }

        const pricePerNight = Number(
            document.getElementById("bookingForm").dataset.price
        );

        const total = nights * pricePerNight;

        estimatedPrice.textContent = total.toLocaleString("en-IN");
    }

    // Checkout must be after check-in
    bookingCheckIn.addEventListener("change", () => {

        if (bookingCheckIn.value) {
            const nextDay = new Date(bookingCheckIn.value + "T00:00:00");
            nextDay.setDate(nextDay.getDate() + 1);

            const minCheckout = [
                nextDay.getFullYear(),
                String(nextDay.getMonth() + 1).padStart(2, "0"),
                String(nextDay.getDate()).padStart(2, "0")
            ].join("-");

            bookingCheckOut.min = minCheckout;

            if (bookingCheckOut.value < minCheckout) {
                bookingCheckOut.value = "";
            }
        }

        calculatePrice();
    });

    bookingCheckOut.addEventListener("change", calculatePrice);
}
