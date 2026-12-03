document.addEventListener("DOMContentLoaded", function () {

    const container = document.querySelector(".container");
    const chania = document.querySelector(".grid-container");

    if (!container) {
        return;
    }


    if (chania) {
        container.after(chania);
    }

    const navbar = document.createElement("nav");

    navbar.className = "navbar";

    navbar.innerHTML = `
        <a href="#top" class="logo">
            irene's corner ♡
        </a>

        <button class="menu-toggle"
                aria-label="Toggle navigation"
                aria-controls="nav-links"
                aria-expanded="false">
            ☰
        </button>

        <div class="nav-links" id="nav-links">
            <a href="#top">Home</a>
            <a href="#about-me">About Me</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#hobbies">Hobbies</a>
            <a href="#gallery">Gallery</a>
        </div>
    `;

    document.body.prepend(navbar);

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    const sectionIDs = {
        "Education / Achievements": "education",
        "Course": "course",
        "IT Experience": "experience",
        "Hobbies & Interests": "hobbies",
        "Goals in Life / Dream": "goals",
        "Picture Gallery": "gallery",
        "My Favorite Websites": "favorite-websites",
        "My Skills": "skills",
        "My Education Background": "education-background",
        "About Me": "about-me"
    };

    const headings = container.querySelectorAll(":scope > h2");

    headings.forEach(function (heading) {

        const card = document.createElement("section");

        card.className = "profile-card";

        card.id = sectionIDs[heading.textContent.trim()]
            || heading.textContent.trim().toLowerCase().replace(/\s+/g, "-");

        heading.before(card);

        let current = heading;

        while (current) {

            const next = current.nextElementSibling;

            if (
                current !== heading &&
                (
                    current.tagName === "H2" ||
                    current.classList.contains("back-to-top")
                )
            ) {
                break;
            }

            card.appendChild(current);

            current = next;

        }

    });


    const profileInfo = document.querySelector(".profile-info");

    if (profileInfo) {

        const welcome = document.createElement("div");

        welcome.className = "welcome-label";

        welcome.textContent = "WELCOME TO MY LITTLE CORNER";

        profileInfo.prepend(welcome);

        const explore = document.createElement("a");

        explore.href = "#about-me";

        explore.className = "explore-button";

        explore.textContent = "Get to Know Me ♡";

        profileInfo.appendChild(explore);

    }


    const galleryImage = document.querySelector(".gallery-image");

    if (galleryImage) {

        const galleryButton = document.createElement("button");

        galleryButton.className = "gallery-trigger";

        galleryButton.setAttribute(
            "aria-label",
            "View full-size gallery picture"
        );

        galleryImage.before(galleryButton);

        galleryButton.appendChild(galleryImage);

        const caption = document.createElement("p");

        caption.className = "gallery-caption";

        caption.textContent = "My Dream Bike — Click to view";

        galleryButton.after(caption);

        const dialog = document.createElement("dialog");

        dialog.className = "image-dialog";

        dialog.innerHTML = `
            <button class="close-image"
                    aria-label="Close picture">
                &times;
            </button>
            <img alt="Full-size gallery picture">
            <p>My Dream Bike</p>
        `;

        document.body.appendChild(dialog);

        dialog.querySelector("img").src = galleryImage.src;

        galleryButton.addEventListener("click", function () {

            dialog.showModal();

        });

        dialog.querySelector(".close-image")
            .addEventListener("click", function () {

                dialog.close();

            });

        dialog.addEventListener("click", function (event) {

            if (event.target === dialog) {
                dialog.close();
            }

        });

    }


    const websiteLinks = document.querySelectorAll(
        "#favorite-websites a"
    );

    websiteLinks.forEach(function (link) {

        link.target = "_blank";

        link.rel = "noopener noreferrer";

    });


    const cards = document.querySelectorAll(".profile-card");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("reveal");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.1
        });

        cards.forEach(function (card) {

            observer.observe(card);

        });

    }


    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        backToTop.textContent = "Back to Top ↑";

    }


    const footer = document.createElement("footer");

    footer.className = "website-footer";

    const year = new Date().getFullYear();

    footer.innerHTML = `
        <p>Made with ♡ by Irene Grace A. Gabuyo</p>

        <p>BS Computer Science — Cybersecurity and Forensics</p>

        <p>&copy; ${year} | All Rights Reserved</p>
    `;

    document.body.appendChild(footer);

});
