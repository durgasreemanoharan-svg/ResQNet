function updateConnectionStatus() {

    const status = document.getElementById("status");

    if (navigator.onLine) {
        status.innerHTML = "🟢 ONLINE MODE";
        status.style.background = "#dff5e1";
    } else {
        status.innerHTML = "🔴 OFFLINE EMERGENCY MODE";
        status.style.background = "#ffd6d6";
    }
}

function sendSOS() {
    alert(
        "🚨 SOS Activated!\n\n" +
        "Your emergency request has been prepared."
    );
}

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

updateConnectionStatus();
function openShelter() {
    document.getElementById("shelterPage").style.display = "block";
    window.scrollTo(0, document.body.scrollHeight);
}

function closeShelter() {
    document.getElementById("shelterPage").style.display = "none";
}