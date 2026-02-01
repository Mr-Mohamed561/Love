function startJourney() {
    alert("الرحلة لسه بتبدأ 💖");
    // بعدين هنربطها بصفحة الرسالة
}

// قلوب متحركة
const heartsContainer = document.querySelector('.hearts');

setInterval(() => {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.animation = 'float 5s linear';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}, 500);
function startJourney() {
    window.location.href = "letter.html";
}