const text = `
من أول ما دخلتي حياتي،
وأنا حاسس إن كل حاجة بقت أوضح وأهدى 💖

ضحكتك بقت أمان،
وكلامك بقى راحة،
ووجودك بقى نعمة بحمد ربنا عليها كل يوم.

أنا مش بوعدك بالكمال،
بس بوعدك أكون دايمًا صادق،
وأختارك كل مرة… من غير تردد ❤️
`;

let index = 0;
const speed = 60;
const letterText = document.getElementById("letterText");
const nextBtn = document.getElementById("nextBtn");

function typeWriter() {
    if (index < text.length) {
        letterText.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, speed);
    } else {
        nextBtn.style.display = "inline-block";
    }
}

typeWriter();

function goNext() {
    window.location.href = "timeline.html"; // الخطوة الجاية
}