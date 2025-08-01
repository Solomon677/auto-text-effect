const containerEl = document.querySelector('.container');

const careers = ['YouTuber', 'Web Developer', 'Designer', 'Freelancer', 'Content Creator'];

let careerIndex = 0;

let characterIndex = 0;

updateText()

function updateText () {
    containerEl.innerHTML = `
        <h1>I am a ${careers[careerIndex].slice(0,characterIndex)}</h1>
    `;

    characterIndex++
    setTimeout(() => {

}, timeout);
}
