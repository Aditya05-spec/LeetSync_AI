console.log("🚀 Background Service Worker Started");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNGFhMWQxZDg0NjEyN2M2NzgyNWU3MiIsImVtYWlsIjoiQWRpdHlhMTIzQGdtYWlsLmNvbSIsImFjY291bnRUeXBlIjoiU3R1ZGVudCIsImlhdCI6MTc4MzI3NzIxMywiZXhwIjoxNzgzODgyMDEzfQ.KeaVlE9LGY0J3I6TZ6p9UPZqpCA-gkzSCE2YzKPGF5k";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.type !== "SUBMISSION") {
        return;
    }

    sendSubmission(message.payload, sendResponse);

    return true; // Keep the message channel open for async work
});

async function sendSubmission(submission, sendResponse) {

    try {

        console.log("📤 Sending submission to backend...");

        const response = await fetch(
            "http://localhost:5000/api/v1/submission",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${TOKEN}`
                },
                body: JSON.stringify(submission)
            }
        );

        const data = await response.json();

        console.log("✅ Backend Response:", data);

        sendResponse(data);

    } catch (err) {

        console.error("❌ Fetch Error:", err);

        sendResponse({
            success: false,
            message: err.message
        });

    }

}