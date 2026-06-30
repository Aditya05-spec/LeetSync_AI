console.log("apiService Loaded");
async function sendSubmission(submission) {
    try {

        const apiKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNDBlNGY5YmFhM2Y1YTljOTFjNDJiYiIsImVtYWlsIjoic215bGVAZ21haWwuY29tIiwiYWNjb3VudFR5cGUiOiJTdHVkZW50IiwiaWF0IjoxNzgyNjM3ODMxLCJleHAiOjE3ODMyNDI2MzF9.akKrDpqHGbsxd97d7l8BBEYe7jUoPu7SNUz1xaFkN7c"; // temporary

        const response = await fetch(
            "http://localhost:5000/api/v1/submission",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                },

                body: JSON.stringify(submission)
            }
        );

        const data = await response.json();

        console.log(data);

    }
    catch(err){

        console.error(err);

    }
}

// 