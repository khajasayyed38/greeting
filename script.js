document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    const greetBtn = document.getElementById('greetBtn');
    const greetingDisplay = document.getElementById('greetingDisplay');
    const greetingText = document.getElementById('greetingText');
    const languageBadge = document.getElementById('languageBadge');

    // Array of greetings in different Indian languages
    const greetings = [
        { lang: 'Hindi', text: 'नमस्ते, {name}!' },
        { lang: 'Bengali', text: 'নমস্কার, {name}!' },
        { lang: 'Telugu', text: 'నమస్కారం, {name}!' },
        { lang: 'Marathi', text: 'नमस्कार, {name}!' },
        { lang: 'Tamil', text: 'வணக்கம், {name}!' },
        { lang: 'Urdu', text: 'ہیلو، {name}!' },
        { lang: 'Gujarati', text: 'નમસ્તે, {name}!' },
        { lang: 'Malayalam', text: 'നമസ്കാരം, {name}!' },
        { lang: 'Kannada', text: 'ನಮಸ್ಕಾರ, {name}!' },
        { lang: 'Punjabi', text: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, {name}!' },
        { lang: 'Odia', text: 'ନମସ୍କାର, {name}!' }
    ];

    let lastIndex = -1;
    let greetInterval = null;

    // Function to get a random greeting different from the last one
    const getRandomGreeting = () => {
        if (greetings.length <= 1) return greetings[0];
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * greetings.length);
        } while (newIndex === lastIndex);
        lastIndex = newIndex;
        return greetings[newIndex];
    };

    // Function to handle the greeting generation and display
    const handleGreet = () => {
        const name = nameInput.value.trim();

        if (!name) {
            // Little shake animation for empty input could go here, but for now just focus inputs
            nameInput.classList.add('error');
            nameInput.focus();
            setTimeout(() => nameInput.classList.remove('error'), 500);
            return;
        }

        // Clear existing interval if button is clicked again
        if (greetInterval) {
            clearInterval(greetInterval);
        }

        const showGreeting = () => {
            greetingDisplay.classList.remove('show');

            setTimeout(() => {
                const randomGreetInfo = getRandomGreeting();
                const personalizedGreeting = randomGreetInfo.text.replace('{name}', name);

                greetingText.textContent = personalizedGreeting;
                languageBadge.textContent = randomGreetInfo.lang;

                greetingDisplay.classList.add('show');
            }, 300); // 300ms delay for smooth fade-out before changing
        };

        // Show first greeting immediately
        showGreeting();

        // Start auto-rotating greetings every 3 seconds
        greetInterval = setInterval(showGreeting, 3000);
    };

    // Event listeners
    greetBtn.addEventListener('click', handleGreet);

    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleGreet();
        }
    });
});
