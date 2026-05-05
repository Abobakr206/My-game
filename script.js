// قائمة الحروف العربية
const letters = ['أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'هـ', 'و', 'ي'];
let targetLetter = '';

// وظيفة لنطق الحرف
function speak(text) {
    const msg = new SpeechSynthesisUtterance();
    msg.text = text;
    msg.lang = 'ar-SA'; // لغة عربية
    msg.rate = 0.8;    // سرعة هادئة مناسبة للطفل
    window.speechSynthesis.speak(msg);
}

function initGame() {
    const container = document.getElementById('letters-container');
    const feedback = document.getElementById('feedback');
    container.innerHTML = '';
    feedback.innerText = "أين تجد هذا الحرف؟";
    feedback.style.color = "#333";

    // اختيار الحرف المستهدف
    targetLetter = letters[Math.floor(Math.random() * letters.length)];
    document.getElementById('target-letter').innerText = targetLetter;
    
    // نطق الحرف المطلوب فور بدء الجولة
    speak("أين حرف " + targetLetter);

    // تجهيز 6 خيارات عشوائية
    let options = [targetLetter];
    while(options.length < 6) {
        let randomLetter = letters[Math.floor(Math.random() * letters.length)];
        if(!options.includes(randomLetter)) options.push(randomLetter);
    }

    // ترتيب الخيارات عشوائياً
    options.sort(() => Math.random() - 0.5);

    // عرض الحروف في الصفحة
    options.forEach(char => {
        const card = document.createElement('div');
        card.className = 'letter-card';
        card.innerText = char;
        card.onclick = () => checkAnswer(char, card);
        container.appendChild(card);
    });
}

function checkAnswer(selected, element) {
    const feedback = document.getElementById('feedback');
    
    if(selected === targetLetter) {
        element.classList.add('correct');
        feedback.innerText = "ممتاز! إجابة صحيحة 🌟";
        feedback.style.color = "#2ed573";
        speak("أحسنت، إجابة صحيحة");
    } else {
        element.classList.add('wrong');
        feedback.innerText = "حاول مرة أخرى 😊";
        feedback.style.color = "#ff4757";
        speak("لا، حاول مرة أخرى");
    }
}

// تشغيل اللعبة لأول مرة
window.onload = initGame;