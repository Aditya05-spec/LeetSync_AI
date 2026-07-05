console.log("apiService Loaded");
async function sendSubmission(submission) {
    try {

        const apiKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNGFhMWQxZDg0NjEyN2M2NzgyNWU3MiIsImVtYWlsIjoiQWRpdHlhMTIzQGdtYWlsLmNvbSIsImFjY291bnRUeXBlIjoiU3R1ZGVudCIsImlhdCI6MTc4MzI3NzIxMywiZXhwIjoxNzgzODgyMDEzfQ.KeaVlE9LGY0J3I6TZ6p9UPZqpCA-gkzSCE2YzKPGF5k"; // temporary
        console.log("Sending JWT:");
        console.log(apiKey);
        console.log("apiService Loaded");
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

        console.log(err);

        return res.status(401).json({
            success: false,
            message: err.message,
        });

    }
}

// 