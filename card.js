// ✏️ عدّل التاريخين دول
const birthdayDate = new Date("2026-01-31"); // مثال: عيد ميلاد
// لو عايز فالنتاين:
// const birthdayDate = new Date("2026-02-14");

const today = new Date();

const title = document.getElementById("cardTitle");
const message = document.getElementById("cardMessage");
const nextBtn = document.getElementById("nextBtn");

if (today < birthdayDate) {
    title.innerText = "⏳ لسه بدري";
    message.innerText =
        "المفاجأة دي مستنيا يومها الجميل 💖\n" +
        "بس حبيت أقولك إنك دايمًا في قلبي.";

} else {
    title.innerText = "🎉 كل سنة وإنتِ طيبة";
    message.innerText =
        "النهارده مش يوم عادي…\n" +
        "ده يوم ميلاد أجمل إنسانة في حياتي ❤️\n\n" +
        "ربنا يخليكي ليا، ويحققلك كل اللي بتحلمي بيه،\n" +
        "وأكون دايمًا سبب ابتسامتك.";

    nextBtn.style.display = "inline-block";
}