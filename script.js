
// Open the invitation
const openButton = document.getElementById("openInvitation");
const welcomeScreen = document.getElementById("welcome");
const invitationScreen = document.getElementById("invitation");

openButton.addEventListener("click", function () {

    const envelope = document.querySelector(".envelope");

    if (envelope) {
        envelope.classList.add("open");
    }

    welcomeScreen.classList.add("hidden");
    invitationScreen.classList.remove("hidden");

    invitationScreen.scrollIntoView({
        behavior: "smooth"
    });

});

// Music play and pause
const musicButton = document.getElementById("musicButton");
const birthdayMusic = document.getElementById("birthdayMusic");

musicButton.addEventListener("click", function () {

    if (birthdayMusic.paused) {

        birthdayMusic.play()
            .then(function () {
                musicButton.textContent = "⏸ Pause Music";
            })
            .catch(function () {
                musicButton.textContent = "▶ Try Playing Music Again";
                alert("Please add the birthday song file to the music folder first.");
            });

    } else {

        birthdayMusic.pause();
        musicButton.textContent = "▶ Play Music";

    }
});

