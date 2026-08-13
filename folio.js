\// Typing Animation
const text = ["Frontend Developer", "Python Developer", "Django Developer"];
let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

function type() {
    const typing = document.getElementById("typing");

    if (!typing) return;

    currentText = text[i].substring(0, j);
    typing.innerHTML = currentText;

    if (!isDeleting && j < text[i].length) {
        j++;
    } else if (isDeleting && j > 0) {
        j--;
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) {
            i = (i + 1) % text.length;
        }
    }

    setTimeout(type, isDeleting ? 50 : 100);
}


// Run everything after page loads
document.addEventListener("DOMContentLoaded", function () {
    type();

    // Contact Popup Functions
    window.showContact = function () {
        const popup = document.getElementById("contactPopup");
        if (popup) {
            popup.style.display = "flex";
        }
    };

    window.closeContact = function () {
        const popup = document.getElementById("contactPopup");
        if (popup) {
            popup.style.display = "none";
        }
    };
    // Close when clicking outside
function closeContactOutside(event) {
    if (event.target.id === "contactPopup") {
        closeContact();
    }
    }
});
