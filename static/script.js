
async function translateText() {

    const inputText = document.getElementById("inputText").value;
    const source = document.getElementById("source").value;
    const target = document.getElementById("target").value;

    const output = document.getElementById("outputText");
    const message = document.getElementById("message");
    const button = document.getElementById("translateBtn");

    if (!inputText.trim()) {
        message.textContent = "Please enter some text!";
        message.style.color = "red";
        return;
    }

    button.disabled = true;
    button.textContent = "Translating...";
    message.textContent = "";
    output.value = "";

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: inputText,
                source: source,
                target: target
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Translation failed");
        }

        output.value = data.translated_text;
        message.textContent = "Translation completed successfully!";
        message.style.color = "green";

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";

    } finally {
        button.disabled = false;
        button.textContent = "Translate";
    }
}


// Copy translated text
function copyText() {

    const output = document.getElementById("outputText");

    if (!output.value) {
        document.getElementById("message").textContent =
            "No translation available to copy!";
        return;
    }

    navigator.clipboard.writeText(output.value)
        .then(() => {
            document.getElementById("message").textContent =
                "Translation copied successfully!";
        })
        .catch(() => {
            document.getElementById("message").textContent =
                "Unable to copy the text.";
        });
}
