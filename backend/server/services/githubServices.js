const {Octokit} = require('@octokit/rest')
const dotenv = require('dotenv')
dotenv.config()

const octokit = new Octokit({
    auth:process.env.GITHUB_TOKEN
})

const verifyGithub = async() => {
    try{
        const data = await octokit.users.getAuthenticated()

        console.log("GitHub Connected");
        console.log("Printing Data : " , data)
    }
    catch(err) {
        console.error("GitHub Authentication Failed");
        console.error(err.message);
    }
}

const createRepository = async() => {
    try{
        const repoName = process.env.GITHUB_REPO
        
        // Check if repo already exits
        await octokit.repos.get({
            owner: process.env.GITHUB_USERNAME,
            repo: repoName
        })

        console.log("Repository already exists.");
    }
    catch(err) {
        if(err.status === 404) {
            console.log("Creating repository")

            await octokit.repos.createForAuthenticatedUser({
                name: process.env.GITHUB_REPO,
                description: "Automatically synced LeetCode solutions by LeetSync AI",
                private: false,
                auto_init: true,
            })

            console.log("Repository created successfully.");
        }
        else {
            console.error(err)
        }
    }
}


const uploadFile = async (path, content, message) => {

    try {
        let sha = undefined;
        // Check whether file already exists
        try {
            const { data } = await octokit.repos.getContent({
                owner: process.env.GITHUB_USERNAME,
                repo: process.env.GITHUB_REPO,
                path,
            });
            sha = data.sha;
        }
        catch(err){
            // 404 means file doesn't exist
            if(err.status !== 404){
                throw err;
            }
        }
        await octokit.repos.createOrUpdateFileContents({
            owner: process.env.GITHUB_USERNAME,
            repo: process.env.GITHUB_REPO,
            path,
            message,
            content: Buffer.from(content).toString("base64"),
            sha,
        });
        console.log(`✅ Uploaded ${path}`);
    }
    catch(err){
        console.error("Upload Failed");
        console.error(err);
    }
};

const pushSubmissionToGithub = async (submission) => {

    const folderName = submission.problemTitle
        .replace(/[<>:"/\\|?*]/g, "")
        .trim();

    const solutionPath = `${folderName}/solution.cpp`;

    const readmePath = `${folderName}/README.md`;

    await uploadFile(
        solutionPath,
        submission.code,
        `Add solution for ${submission.problemTitle}`
    );

    await uploadFile(
        readmePath,
        submission.readme,
        `Add README for ${submission.problemTitle}`
    );

    return `https://github.com/${process.env.GITHUB_USERNAME}/${process.env.GITHUB_REPO}/tree/main/${encodeURIComponent(folderName)}`;
};

module.exports = {
    octokit,
    verifyGithub,
    createRepository,
    uploadFile,
    pushSubmissionToGithub
}