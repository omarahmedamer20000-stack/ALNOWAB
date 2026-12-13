
// ALNOWAB - Research Website

// فتح صفحة بحث الطالب
function openPage(student) {
    window.location.href = student + ".html";
}

// العودة للصفحة الرئيسية
function goHome() {
    window.location.href = "index.html";
}

// ظهور البطاقات عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card, index) {

        card.style.opacity = "0";

        card.style.transform = "translateY(20px)";

        setTimeout(function () {

            card.style.transition = "all 0.6s ease";

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }, index * 150);

    });

});

// رسالة ترحيب في وحدة التحكم
console.log("Welcome to ALNOWAB Research Website");
