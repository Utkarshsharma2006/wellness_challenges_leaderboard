// ACTIVITY DATA

let activity = JSON.parse(localStorage.getItem("activity")) || {
    steps: 0,
    cardio: 0,
    water: 0,
    sleep: 0
};


// PAGE NAVIGATION

function showPage(pageName) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    window.scrollTo(0, 0);
}


// LOG ACTIVITY

function logActivity() {

    let type = document.getElementById("activityType").value;

    let value = Number(
        document.getElementById("activityValue").value
    );

    if (!Number.isFinite(value) || value <= 0) {
        alert("Please enter a valid positive value!");
        return;
    }

    activity[type] += value;

    localStorage.setItem("activity", JSON.stringify(activity));

    updateDashboard();

    document.getElementById("activityValue").value = "";

    alert("Activity successfully saved!");
}


// UPDATE DASHBOARD

function updateDashboard() {

    document.getElementById("totalSteps").innerText =
        activity.steps.toLocaleString();

    document.getElementById("totalCardio").innerText =
        activity.cardio;

    document.getElementById("totalWater").innerText =
        activity.water;

    document.getElementById("totalSleep").innerText =
        activity.sleep;

    // UPDATE PROGRESS RINGS

    updateRing("step", activity.steps, 10000, "steps");
    updateRing("cardio", activity.cardio, 45, "mins");
    updateRing("water", activity.water, 8, "glasses");
    updateRing("sleep", activity.sleep, 8, "hrs");

    // LEADERBOARD

    let score = Math.floor(activity.steps / 100);

    document.getElementById("leaderSteps").innerText =
        activity.steps.toLocaleString();

    document.getElementById("leaderScore").innerText =
        score + " pts";
}


// PROGRESS RING CALCULATION

function updateRing(name, value, target, unit) {

    let percentage = Math.min(
        Math.round((value / target) * 100),
        100
    );

    document.getElementById(name + "Percent").innerText =
        percentage + "%";

    document.getElementById(name + "Percent")
        .parentElement.style.borderColor = "#00a878";

    let valueText = value + " / " + target + " " + unit;

    document.getElementById(name + "Value").innerText =
        valueText;
}


// JOIN CHALLENGE

function joinChallenge(button) {

    if (button.innerText === "Joined") {
        return;
    }

    button.innerText = "Joined ✓";
    button.style.background = "#64748b";

    alert("Congratulations! You joined the challenge.");
}


// RESET DATA

document.querySelector(".reset").addEventListener("click", function() {

    if (confirm("Are you sure you want to reset all activity?")) {

        activity = {
            steps: 0,
            cardio: 0,
            water: 0,
            sleep: 0
        };

        localStorage.removeItem("activity");

        updateDashboard();
    }

});


// LOAD SAVED DATA

updateDashboard();
