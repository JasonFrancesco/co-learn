const inputField = document.getElementById('user-input');
const checkButton = document.getElementById('btn-check');
const feedbackText = document.getElementById('feedback-text');

checkButton.addEventListener('click', () => {
    handleCheck();
});

inputField.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCheck();
});

function handleCheck() {
    const value = parseInt(inputField.value);

    feedbackText.classList.remove('hidden', 'is-prime', 'not-prime');

    if (!value && value !== 0) {
        feedbackText.textContent = "Mohon masuk kan angka";
        feedbackText.style.color = "orange";
        return;
    }

    if (value < 0) {
        feedbackText.textContent = "Bilangan prima ga bisa minus ya.";
        feedbackText.classList.add('not-prime');
        return;
    }

    if (isPrimeNumber(value)) {
        feedbackText.textContent = `${value} adalah Bilangan Prima!`;
        feedbackText.classList.add('is-prime');
    } else {
        feedbackText.textContent = `${value} bukan Bilangan Prima`;
        feedbackText.classList.add('not-prime');
    }
}

function isPrimeNumber(num) {
    if (num <= 1) return false;
    
    if (num === 2) return true;

    if (num % 2 === 0) return false;

    return true;
}