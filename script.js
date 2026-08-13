/* =================================
   NAVBAR MOBILE
================================= */

const menuButton =
    document.getElementById("menuButton");

const navMenu =
    document.querySelector(".nav-menu");


menuButton.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


/* Tutup menu setelah link diklik */

const navLinks =
    document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


/* =================================
   CHECKLIST
================================= */

const checkboxes =
    document.querySelectorAll(
        '.check-item input[type="checkbox"]'
    );

const progress =
    document.getElementById("progress");

const progressText =
    document.getElementById("progressText");

const heroProgress =
    document.getElementById("heroProgress");

const heroProgressText =
    document.getElementById("heroProgressText");


/* Update progress */

function updateProgress() {

    const total =
        checkboxes.length;

    let completed = 0;


    checkboxes.forEach((checkbox, index) => {

        const parent =
            checkbox.closest(".check-item");


        if (checkbox.checked) {

            completed++;

            parent.classList.add("completed");

        } else {

            parent.classList.remove("completed");

        }

    });


    const percentage =
        total === 0
            ? 0
            : Math.round(
                (completed / total) * 100
            );


    /* Progress utama */

    progress.style.width =
        percentage + "%";

    progressText.textContent =
        percentage + "%";


    /* Progress hero */

    heroProgress.style.width =
        percentage + "%";

    heroProgressText.textContent =
        percentage + "%";


    /* Simpan ke localStorage */

    const checklistData =
        Array.from(checkboxes)
            .map(checkbox => checkbox.checked);


    localStorage.setItem(
        "unimedChecklist",
        JSON.stringify(checklistData)
    );

}


/* Event checkbox */

checkboxes.forEach(checkbox => {

    checkbox.addEventListener(
        "change",
        updateProgress
    );

});


/* =================================
   LOAD CHECKLIST
================================= */

function loadChecklist() {

    const saved =
        localStorage.getItem(
            "unimedChecklist"
        );


    if (!saved) {

        updateProgress();

        return;

    }


    try {

        const data =
            JSON.parse(saved);


        checkboxes.forEach(
            (checkbox, index) => {

                checkbox.checked =
                    data[index] || false;

            }
        );

    } catch (error) {

        console.log(
            "Data checklist tidak dapat dibaca."
        );

    }


    updateProgress();

}


loadChecklist();


/* =================================
   TARGET PROGRAM STUDI
================================= */

const targetInput =
    document.getElementById(
        "targetInput"
    );

const saveTarget =
    document.getElementById(
        "saveTarget"
    );

const targetMessage =
    document.getElementById(
        "targetMessage"
    );


/* Load target */

const savedTarget =
    localStorage.getItem(
        "unimedTarget"
    );


if (savedTarget) {

    targetInput.value =
        savedTarget;

    targetMessage.textContent =
        "🎯 Target tersimpan: " +
        savedTarget;

}


/* Simpan target */

saveTarget.addEventListener(
    "click",
    () => {

        const target =
            targetInput.value.trim();


        if (target === "") {

            targetMessage.textContent =
                "⚠️ Silakan masukkan target program studi.";

            targetMessage.style.color =
                "#dc3545";

            return;

        }


        localStorage.setItem(
            "unimedTarget",
            target
        );


        targetMessage.textContent =
            "✅ Target berhasil disimpan: " +
            target;

        targetMessage.style.color =
            "#198754";

    }
);


/* =================================
   ENTER UNTUK SIMPAN TARGET
================================= */

targetInput.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {

            saveTarget.click();

        }

    }
);


/* =================================
   ANIMASI CARD SAAT SCROLL
================================= */

const cards =
    document.querySelectorAll(
        ".card, .tip"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


cards.forEach(card => {

    observer.observe(card);

});