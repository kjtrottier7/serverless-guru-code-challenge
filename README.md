# Serverless Guru Challenge - Full Stack Application

## Overview

This project is a **full-stack inventory tracking application** built with:

- **Backend**: Serverless Framework on AWS (DynamoDB)  
- **Frontend**: React.js application with intuitive design  
- **CI/CD**: GitHub Actions pipeline with automatic deployments for `dev` and `prod` stages  
- **Active URL**: http://serverless-guru-challenge-frontend-kjt.s3-website.us-east-2.amazonaws.com

The backend exposes a REST API supporting **CRUD operations** (Create, Read, Update, Delete) on inventory items. Each item includes:

- `id` (UUID)  
- `name` (string)  
- `quantity` (integer)  
- `price` (float)  
- `category` (string)  
- `createdAt` (ISO date string)  
- `updatedAt` (ISO date string)  

---

## Features

### Backend

- 5 Lambda functions: `create`, `get (all & single)`, `update`, `delete`  
- AWS DynamoDB table managed via Serverless Framework
- API Gateway REST API
- Multi-stage deployments (`dev` and `prod`)  
- CI/CD pipeline triggers automatically on pushes to `dev` and `main` branches  
- Error handling and logging for all endpoints  

### Frontend

- React application supporting all CRUD operations  
- Responsive UI using **CSS Grid** and standardized styles  
- Input validation and editable table interface  
- Works across multiple device sizes (mobile, tablet, desktop)  
- Separate table for creating new items, inline editing for updates  

---

## Getting Started

### Backend

1. Clone Repository:

```cmd
git clone https://github.com/kjtrottier7/serverless-guru-code-challenge.git
cd serverless-guru-challenge/backend
```
2. Install Dependencies:

```cmd
npm install
```
3. Deploy to AWS (REQUIRES AWS Credentials and Serverless License Key):

```cmd
npx serverless deploy --stage dev
```
- `dev` stage is for testing
- `prod` stage is for production

#### API Endpoints
| Method | Path        | Description          |
| ------ | ----------- | -------------------- |
| GET    | /items      | Retrieve all items   |
| GET    | /items/{id} | Retrieve single item |
| POST   | /items      | Create new item      |
| PUT    | /items/{id} | Update existing item |
| DELETE | /items/{id} | Delete item          |


### Frontend

1. Navigate to Frontend folder:

```cmd
cd ../frontend
```
2. Install Dependencies:

```cmd
npm install
```
3. Configure `.env` file with backend url:

```env
REACT_APP_API_URL=https://<your-api-gateway-url>
```
4. Run Locally:

```cmd
npm start
```
5. Build for Production:

```cmd
npm run build
```

### CI/CD Pipeline

- GitHub Actions watches `dev` and `main` branches
- On push to `dev` deploys backend to `dev` stage
- On push to `prod` deploys backend and frontend to `prod` stage
- Uses secrets for `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `SERVERLESS_LICENSE_KEY`, and `FRONT_END_BUCKET`

Successful Deployment to both `dev` and `prod`:
![Deployment Logs](./images/successful_deployment.png)

Backend Deployment Process Pipeline:

![Backend Log](./images/backend_deployment.png)

### VIDEO OVERVIEW
https://www.loom.com/share/8f3dd8dc19f9456cab0e7cd9bb42f7f2

