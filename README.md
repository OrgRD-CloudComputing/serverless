# Serverless Email Verification – Fork Repository

This is my development fork for the **CSYE 6225 Cloud Computing – Serverless Assignment**.  
All Lambda and Terraform implementation work will be done here and later merged into the organization’s repository.

---

## Repository Overview

- `src/` → AWS Lambda source code (email sending logic)
- `terraform/` → Infrastructure as Code (SNS, IAM, Lambda deployment)
- `.github/workflows/` → CI/CD pipeline for Lambda deployment
- `README.md` → Setup and deployment instructions

---

## Prerequisites

- AWS account with Lambda, SNS, IAM, and CloudWatch permissions
- Node.js ≥ 20
- Terraform ≥ 1.8
- AWS CLI configured with your **Dev account credentials**
- GitHub secrets:
  - `AWS_ACCESS_KEY_ID_DEV`
  - `AWS_SECRET_ACCESS_KEY_DEV`

---

## Setup Instructions

### Install dependencies

```bash
npm install
```
