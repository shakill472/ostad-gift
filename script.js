
const messages = [
    "در حال اتصال به سیستم...",
    "در حال بررسی اطلاعات استاد...",
    "در حال بارگذاری پرونده محرمانه...",
    "در حال جستجوی یک مناسبت خاص...",
    "وضعیت: مأموریت تولد با موفقیت فعال شد!"
];

const lineElements = [
    document.getElementById("line1"),
    document.getElementById("line2"),
    document.getElementById("line3"),
    document.getElementById("line4"),
    document.getElementById("line5")
];

const startButton = document.getElementById("startButton");
const profile = document.getElementById("profile");


// نمایش مرحله‌ای متن‌های ترمینال
async function showTerminalMessages() {

    for (let i = 0; i < messages.length; i++) {

        lineElements[i].textContent = "> " + messages[i];

        await new Promise(resolve => setTimeout(resolve, 650));

    }

}


// باز کردن پرونده استاد
startButton.addEventListener("click", function () {

    profile.classList.remove("hidden");

    startButton.textContent = "پرونده باز شد";

    startButton.disabled = true;

    profile.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// اجرای پروتکل تولد
const birthdayButton = document.getElementById("birthdayButton");
const birthdayMessage = document.getElementById("birthdayMessage");

birthdayButton.addEventListener("click", function () {

    birthdayMessage.classList.remove("hidden");

    birthdayButton.textContent = "پروتکل با موفقیت اجرا شد!";

    birthdayButton.disabled = true;

    birthdayMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// شروع اجرای ترمینال
showTerminalMessages();
