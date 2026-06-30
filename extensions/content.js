console.clear();

console.count("🚀 LeetSync Started");

const currentURL = window.location.href;

console.log("Current URL:", currentURL);

const isProblemPage = currentURL.includes("/problems/");

if (isProblemPage) {
    console.log("✅ LeetCode Problem Page Detected");
}

const slug = currentURL.split("/problems/")[1].split("/")[0];

console.log("Problem Slug:", slug);
let submitted = false;

const observer = new MutationObserver(() => {

    const result = document.querySelector(
        '[data-e2e-locator="submission-result"]'
    );

    if (!result) return;

    const status = result.textContent.trim();

    if (status === "Accepted" && !submitted) {
        submitted = true;
        const submission = extractSubmission(slug);

        console.log("Before API");
        console.log(submission);

       chrome.runtime.sendMessage(
            {
                type: "SUBMISSION",
                payload: submission
            },
            (response) => {
                console.log("Backend Response:", response);
            }
        );

        console.log("After API");
        observer.disconnect();
    }

});

observer.observe(document.body, {
    childList: true,
    subtree: true,
});