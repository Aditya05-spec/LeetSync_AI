function extractProblemTitle(problemSlug) {

    const problemLink = document.querySelector(
        `a[href="/problems/${problemSlug}/"]`
    );

    if (!problemLink) {
        return "";
    }

    return problemLink.textContent
        .trim()
        .replace(/^\d+\.\s*/, "");
}

function extractCode() {

    return Array.from(document.querySelectorAll(".view-line"))
        .map(line => line.innerText)
        .join("\n")
        .trim();
}

function extractSubmission(problemSlug) {

    return {

        problemTitle: extractProblemTitle(problemSlug),

        problemSlug,

        code: extractCode()

    };
}