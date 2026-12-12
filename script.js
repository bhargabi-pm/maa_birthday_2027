
document.addEventListener("DOMContentLoaded", function () {

    const openButton = document.getElementById("openInvitation");
    const welcomeScreen = document.getElementById("welcome");
    const invitationScreen = document.getElementById("invitation");

    // Open the birthday invitation
    if (openButton && welcomeScreen && invitationScreen) {

        openButton.addEventListener("click", function () {

            const envelope = document.querySelector(".envelope");

            openButton.disabled = true;

            if (envelope) {
                envelope.classList.add("open");
            }

            // Allow the envelope animation to play
            setTimeout(function () {
                welcomeScreen.classList.add("hidden");
                invitationScreen.classList.remove("hidden");

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 900);
        });
    }

    // Music play and pause
    const musicButton = document.getElementById("musicButton");
    const birthdayMusic = document.getElementById("birthdayMusic");

    if (musicButton && birthdayMusic) {

        musicButton.addEventListener("click", function () {

            if (birthdayMusic.paused) {

                birthdayMusic.play()
                    .then(function () {
                        musicButton.textContent = "⏸ Pause Music";
                    })
                    .catch(function () {
                        musicButton.textContent = "▶ Try Playing Music Again";
                        alert("Please check that the birthday song file is uploaded correctly.");
                    });

            } else {

                birthdayMusic.pause();
                musicButton.textContent = "♫ Play Music";

            }
        });
    }

    // Full-screen photo gallery
    const galleryPhotos = document.querySelectorAll(".photo-gallery img");
    const photoViewer = document.getElementById("photoViewer");
    const expandedPhoto = document.getElementById("expandedPhoto");
    const closePhoto = document.getElementById("closePhoto");

    galleryPhotos.forEach(function (photo) {
        photo.addEventListener("click", function () {
            expandedPhoto.src = photo.src;
            photoViewer.classList.add("active");
        });
    });

    function closePhotoViewer() {
        photoViewer.classList.remove("active");
        expandedPhoto.src = "";
    }

    closePhoto.addEventListener("click", closePhotoViewer);

    photoViewer.addEventListener("click", function (event) {
        if (event.target === photoViewer) {
            closePhotoViewer();
        }
    });

});
