const yesbtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionSection = document.getElementById('questionSection');
const successSection = document.getElementById('successSection');

let isSwapped = false;

const swapButtons = () => {
    const yesRect = yesbtn.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();

    const dx = noRect.left - yesRect.left;
    const dy = noRect.top - yesRect.top;

    if (!isSwapped) {
        yesbtn.style.transform = `translate(${dx}px, ${dy}px)`;
        noBtn.style.transform = `translate(${-dx}px, ${-dy}px)`;
    } else {
        yesbtn.style.transform = `translate(0, 0)`;
        noBtn.style.transform = `translate(0, 0)`;
    }

    isSwapped = !isSwapped;
};

noBtn.addEventListener("mouseover", () => {
    setTimeout(swapButtons, 100);
});

yesbtn.addEventListener('click', () => {
    questionSection.style.display = 'none';
    successSection.style.display = 'block';
    noBtn.remove();
});