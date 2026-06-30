console.log("🚀 Background Service Worker Started");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNDBlNGY5YmFhM2Y1YTljOTFjNDJiYiIsImVtYWlsIjoic215bGVAZ21haWwuY29tIiwiYWNjb3VudFR5cGUiOiJTdHVkZW50IiwiaWF0IjoxNzgyNjM3ODMxLCJleHAiOjE3ODMyNDI2MzF9.akKrDpqHGbsxd97d7l8BBEYe7jUoPu7SNUz1xaFkN7c";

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