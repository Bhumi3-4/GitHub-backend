const express = require("express");
const issueController = require("../controllers/issueController");

const issueRouter = express.Router();

issueRouter.get("/issue/create", issueController.createIssue);
issueRouter.post("/issue/update/:id", issueController.updateIssueById);
issueRouter.post("/issue/delete/:id", issueController.deleteIssueById);
issueRouter.get("/issue/all", issueController.getAllIssues);
issueRouter.put("/issue/:id", issueController.getIssueById);

module.exports = issueRouter;