
document.querySelectorAll(".wishlist-btn").forEach((button) => {

    button.addEventListener("click", async (event) => {

        event.preventDefault();
        event.stopPropagation();

        const listingId = button.dataset.listingId;
        const heart = button.querySelector("i");

        try {
            const response = await fetch(`/listings/wishlist/${listingId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                }
            });

      const responseText = await response.text();

console.log("Status:", response.status);
console.log("Response URL:", response.url);
console.log("Response:", responseText);

const result = JSON.parse(responseText);

            if (!response.ok || !result.success) {
                alert(result.message || "Something went wrong!");
                return;
            }

            if (result.added) {
                heart.classList.remove("fa-regular");
                heart.classList.add("fa-solid", "favorited");
            } else {
                heart.classList.remove("fa-solid", "favorited");
                heart.classList.add("fa-regular");
            }

        } catch (error) {
            console.error("Wishlist error:", error);
            alert("Unable to update wishlist!");
        }

    });

});
