const express = require('express')
const router = express.Router()

const submissionController = require('../controller/submissionController')
const {auth} = require('../middlewares/auth')

router.post("/" , auth , submissionController.createSubmission)
router.get("/" , auth , submissionController.getAllMySubmissions)
router.get("/:id", auth, submissionController.getSubmissionById);
router.delete("/:id", auth, submissionController.deleteSubmission);

module.exports = router