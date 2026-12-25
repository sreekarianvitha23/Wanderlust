
const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");

// Get today's date in local time (YYYY-MM-DD)
const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

if (checkIn && checkOut) {

    // Prevent selecting past dates
    checkIn.min = localToday;
    checkOut.min = localToday;

    // Checkout must be after check-in
    checkIn.addEventListener("change", () => {
        if (checkIn.value) {
            const nextDay = new Date(checkIn.value + "T00:00:00");
            nextDay.setDate(nextDay.getDate() + 1);

            const minCheckout = [
                nextDay.getFullYear(),
                String(nextDay.getMonth() + 1).padStart(2, "0"),
                String(nextDay.getDate()).padStart(2, "0")
            ].join("-");

            checkOut.min = minCheckout;

            if (checkOut.value && checkOut.value < minCheckout) {
                checkOut.value = "";
            }
        }
    });
}
