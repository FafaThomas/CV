(function () {
    const project = document.querySelector(".qs5");
    const screen = project.querySelector(".qs5-screen");
    const shot = project.querySelector(".qs5-shot");
    const boot = project.querySelector(".qs5-boot");
    const caption = project.querySelector(".qs5-caption");
    const buttons = project.querySelectorAll(".qs5-strip button");
    const bootTime = 2200;

    buttons.forEach(button => button.addEventListener("click", () => {
        const picture = button.querySelector("img");
        screen.classList.remove("is-booting");
        shot.src = picture.src;
        shot.alt = picture.alt;
        caption.textContent = button.dataset.caption;
        buttons.forEach(other => other.setAttribute("aria-pressed", other === button));
    }));

    // Plays the launcher's opening animation once, the first time the screen is seen.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) {
            return;
        }

        observer.disconnect();
        boot.onload = () => {
            screen.classList.add("is-booting");
            setTimeout(() => screen.classList.remove("is-booting"), bootTime);
        };
        boot.src = boot.dataset.src;
    }, { threshold: 0.4 });
    observer.observe(screen);
})();
