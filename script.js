const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");

translateBtn.addEventListener("click", translateText);

swapBtn.addEventListener("click", () => {

    const source = document.getElementById("sourceLang");
    const target = document.getElementById("targetLang");

    let temp = source.value;
    source.value = target.value;
    target.value = temp;
});

async function translateText() {

    const text = document.getElementById("inputText").value;

    const source =
        document.getElementById("sourceLang").value;

    const target =
        document.getElementById("targetLang").value;

    if (!text.trim()) {
        alert("Please enter some text");
        return;
    }

    try {

        const response = await fetch(
            "/translate",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    text,
                    source,
                    target
                })
            }
        );

       const data = await response.json();

console.log("API Response:", data);

document.getElementById("outputText").value =
    data.translatedText || JSON.stringify(data);

    } catch (error) {

        console.error(error);
        alert("Translation failed");
    }
}

function speakText() {

    const text = document.getElementById("outputText").value;

    if (!text.trim()) {
        alert("No text available");
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);

    const target =
        document.getElementById("targetLang").value;

    if (target === "ta") {
        speech.lang = "ta-IN";
    } else if (target === "hi") {
        speech.lang = "hi-IN";
    } else {
        speech.lang = "en-US";
    }

    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}