// ===============================
// Typing Animation
// ===============================

const text = "I miss you more than words can ever express ❤️";
let index = 0;

function typeWriter() {
    const typing = document.getElementById("typing");

    if (!typing) return;

    if (index < text.length) {
        typing.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 80);
    }
}

// ===============================
// Run after page loads
// ===============================

window.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // Open Letter (Hero Button)
    // ===============================

    const button = document.getElementById("openBtn");
    const letter = document.getElementById("letter");

    if (button && letter) {

        button.addEventListener("click", () => {

            letter.classList.remove("hidden");

            letter.scrollIntoView({
                behavior: "smooth"
            });

        });

        button.addEventListener("mouseover", () => {
            button.style.boxShadow = "0 0 40px white";
        });

        button.addEventListener("mouseout", () => {
            button.style.boxShadow = "";
        });
    }

    // ===============================
    // Welcome Screen
    // ===============================

    const enterBtn = document.getElementById("enterBtn");
    const welcome = document.getElementById("welcome");
    const mainWebsite = document.getElementById("mainWebsite");
    const bgMusic = document.getElementById("bgMusic");

    if (enterBtn && welcome && mainWebsite) {

        enterBtn.addEventListener("click", () => {

            welcome.style.opacity = "0";

            setTimeout(() => {

                welcome.style.display = "none";
                mainWebsite.style.display = "block";

                if (bgMusic) {
                    bgMusic.play().catch(() => {});
                }

                index = 0;
                const typing = document.getElementById("typing");
                if (typing) typing.innerHTML = "";

                typeWriter();

            }, 1000);

        });

    }

    // ===============================
    // Envelope
    // ===============================

    const envelope = document.getElementById("envelope");
    const openLetter = document.getElementById("openLetter");

    if (envelope && openLetter) {

        openLetter.addEventListener("click", () => {

            envelope.classList.toggle("open");

            if (envelope.classList.contains("open")) {
                openLetter.innerHTML = "❤️ Close Letter";
            } else {
                openLetter.innerHTML = "💌 Open My Letter";
            }

        });

    }

    // ===============================
    // Final Button
    // ===============================

    const finalBtn = document.getElementById("finalBtn");
    const secretMessage = document.getElementById("secretMessage");

    if (finalBtn && secretMessage) {

        finalBtn.addEventListener("click", () => {

            secretMessage.classList.add("show");
            finalBtn.innerHTML = "❤️ Thank You ❤️";

            if (typeof confetti === "function") {
                confetti({
                    particleCount: 200,
                    spread: 120,
                    origin: { y: 0.6 }
                });
            }

        });

    }

    // ===============================
    // Fade-in Sections
    // ===============================

    const sections = document.querySelectorAll("section");

    if (sections.length > 0) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }

            });

        });

        sections.forEach((section) => {

            section.style.opacity = "0";
            section.style.transform = "translateY(60px)";
            section.style.transition = "1s";

            observer.observe(section);

        });

    }

    // ===============================
    // Floating Hearts
    // ===============================

    const hearts = document.querySelector(".hearts");

    if (hearts) {

        function createHeart() {

            const heart = document.createElement("div");

            heart.classList.add("heart");
            heart.innerHTML = "❤️";

            heart.style.left = Math.random() * 100 + "%";
            heart.style.fontSize = (20 + Math.random() * 25) + "px";
            heart.style.animationDuration = (5 + Math.random() * 5) + "s";

            hearts.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 10000);

        }

        setInterval(createHeart, 350);

    }

    // ===============================
    // Image Click Effect
    // ===============================

    const images = document.querySelectorAll(".photos img");

    images.forEach((img) => {

        img.addEventListener("click", () => {

            img.style.transform = "scale(1.15)";

            setTimeout(() => {
                img.style.transform = "scale(1)";
            }, 500);

        });

    });

    // ===============================
    // Memory Timeline
    // ===============================

    const memories = document.querySelectorAll(".memory");

    if (memories.length > 0) {

        const memoryObserver = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }

            });

        });

        memories.forEach((memory) => {
            memoryObserver.observe(memory);
        });

    }

});
const heartsContainer = document.querySelector(".hearts");

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 30) + "px";
    heart.style.animationDuration = (6 + Math.random() * 8) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 12000);
}

setInterval(createHeart, 1500);
