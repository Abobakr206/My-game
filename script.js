// قائمة الحروف العربية
const letters = ['أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'هـ', 'و', 'ي'];
let targetLetter = '';

// وظيفة لنطق الحرف بطريقة محسنة
function speak(text) {
    // هذا السطر يوقف أي صوت شغال حالاً لمنع التقطيع
    window.speechSynthesis.cancel(); 

    const msg = new SpeechSynthesisUtterance();
    msg.text = text;
    msg.lang = 'ar-SA'; 
    msg.rate = 0.8;    // سرعة النطق
    msg.pitch = 1;    // درجة الصوت
    
    window.speechSynthesis.speak(msg);
}

function initGame() {
    const container = document.getElementById('letters-container');
    const feedback = document.getElementById('feedback');
    container.innerHTML = '';
    feedback.innerText = "أين تجد هذا الحرف؟";
    feedback.style.color = "#333";

    targetLetter = letters[Math.floor(Math.random() * letters.length)];
    document.getElementById('target-letter').innerText = targetLetter;
    
    // نطق الحرف المطلوب (مع تأخير بسيط جداً لضمان جاهزية المتصفح)
    setTimeout(() => {
        speak("أين حرف " + targetLetter);
    }, 100);

    let options = [targetLetter];
    while(options.length < 6) {
        let randomLetter = letters[Math.floor(Math.random() * letters.length)];
        if(!options.includes(randomLetter)) options.push(randomLetter);
    }

    options.sort(() => Math.random() - 0.5);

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

// تشغيل اللعبة
window.onload = initGame;
