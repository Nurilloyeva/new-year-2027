const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

function updateCountdown() {
    const newYear = new Date("January 1, 2027 00:00:00").getTime();
    const now = new Date().getTime();
    const difference = newYear - now;

    if (difference <= 0) {
        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const video = document.querySelector(".hero-background-video");
const soundToggle = document.getElementById("soundToggle");

soundToggle.addEventListener("click", async function () {
    video.muted = !video.muted;

    if (!video.muted) {
        try {
            await video.play();
            soundToggle.textContent = "🔇 OVOZNI O‘CHIRISH";
            soundToggle.classList.add("active");
        } catch (error) {
            video.muted = true;
            soundToggle.textContent = "🔊 OVOZNI YOQISH";
            soundToggle.classList.remove("active");
        }
    } else {
        soundToggle.textContent = "🔊 OVOZNI YOQISH";
        soundToggle.classList.remove("active");
    }
});

const invitationForm = document.getElementById("invitationForm");
const formMessage = document.getElementById("formMessage");

invitationForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton = invitationForm.querySelector("button[type='submit']");
    const formData = new URLSearchParams(new FormData(invitationForm));

    submitButton.disabled = true;
    submitButton.textContent = "YUBORILMOQDA...";
    formMessage.textContent = "";

    try {
        const response = await fetch("/api/invitations", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: formData
        });

        const result = await response.text();

        if (!response.ok) {
            throw new Error(result || "Server xatosi");
        }

        formMessage.textContent = "Taklifnomangiz muvaffaqiyatli yuborildi! 🎉";
        invitationForm.reset();

    } catch (error) {
        formMessage.textContent = "Server bilan bog‘lanib bo‘lmadi. Server ishlayotganini tekshiring.";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "TAKLIFNOMANI TASDIQLASH VA SALUT OTISH";
    }
});