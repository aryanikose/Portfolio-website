// Initialize EmailJS (Replace 'YOUR_PUBLIC_KEY' with yours)
(function() {
    emailjs.init("6m98zLXx4m_2fBw4s");
})();

// Handle Form Submission
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Send form using EmailJS
    emailjs.sendForm('service_jwmj0d9', 'template_lcglwto', this)
        .then(function() {
            alert('Message Sent Successfully!');
        }, function(error) {
            alert('Failed to send... ' + JSON.stringify(error));
        });
});

// Scroll Reveal Logic
const reveal = () => {
    const sections = document.querySelectorAll('.section-reveal');
    sections.forEach(s => {
        const top = s.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            s.classList.add('visible');
        }
    });
};

// Typewriter Effect Logic
const textElement = document.getElementById('typewriter');
const phrases = ['Clean Code.', 'Modern UI.', 'Scalable Web Apps.' ,'Full-Stack Architecture.'];
let phraseIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < phrases[phraseIndex].length) {
        textElement.textContent += phrases[phraseIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        textElement.textContent = phrases[phraseIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 500);
    }
}

document.addEventListener('DOMContentLoaded', type);

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);