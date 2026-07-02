const Submission = require('../model/Submission')
const {getProblemDetails} = require('../services/leetcodeServices')
const {analyzeSubmission} = require('../services/ai.services')
const {pushSubmissionToGithub} = require('../services/githubServices')

exports.createSubmission = async(req , res) => {
    try{
        // Fetch data
        const {problemTitle, problemSlug , code} = req.body;
        
        // Fetch user from JWT
        const user = req.user.id

        //Validation
        if(!problemSlug || !code || !problemTitle) {
            return res.status(400).json({
                sucess:false,
                message:"All required fields must be provided"
            })
        }

        const existingSubmission = await Submission.findOne({
            user,
            problemSlug
        });

        if (existingSubmission) {
            return res.status(409).json({
                success: false,
                message: "Problem already synced."
            });
        }

        const submission = await Submission.create({
            user,
            problemSlug,
            code,
            problemTitle
        })
        const aiResponse = await analyzeSubmission(submission);

        submission.analysis = {
            approach: aiResponse.analysis.approach,
            timeComplexity: aiResponse.analysis.timeComplexity,
            spaceComplexity: aiResponse.analysis.spaceComplexity,
            concepts: aiResponse.analysis.concepts,
        };

        submission.readme = aiResponse.analysis.readme;

        submission.aiStatus = "completed";

        await submission.save();

        // Push files to GitHub
        const githubUrl = await pushSubmissionToGithub(submission);

        // Save GitHub URL
        submission.githubUrl = githubUrl;

        await submission.save();

        const metadata = await getProblemDetails(problemSlug);

        console.log(metadata);

        return res.status(201).json({
            success: true,
            message: "Submission created successfully.",
            data: submission,
        });
    }
    catch(err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}

exports.getAllMySubmissions = async(req , res) => {
    try{    
        const userId = req.user.id

        const mySubmission = await Submission.find({user : userId}).sort({createdAt : -1})

        return res.status(200).json({
            success:true,
            count : mySubmission.length,
            data : mySubmission
        })
    }
    catch(err) {
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });
    }
}

exports.getSubmissionById = async (req, res) => {
    try{
        const { id } = req.params;
        const submission = await Submission.findById(id);

        if(!submission){

            return res.status(404).json({
                success:false,
                message:"Submission not found"
            });

        }

        if(submission.user.toString() !== req.user.id){

            return res.status(403).json({
                success:false,
                message:"Unauthorized Access"
            });

        }

        return res.status(200).json({
            success:true,
            data:submission
        });

    }
    catch(err){

        console.log(err);

        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });

    }
}

exports.deleteSubmission = async (req,res)=>{

    try{

        const {id}=req.params;

        const submission=await Submission.findById(id);

        if(!submission){

            return res.status(404).json({
                success:false,
                message:"Submission not found"
            });

        }

        if(submission.user.toString()!==req.user.id){

            return res.status(403).json({
                success:false,
                message:"Unauthorized"
            });

        }

        await Submission.findByIdAndDelete(id);

        return res.status(200).json({
            success:true,
            message:"Submission deleted successfully"
        });

    }
    catch(err){

        console.log(err);

        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });

    }

}