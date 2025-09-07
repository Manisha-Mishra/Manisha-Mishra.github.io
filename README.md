# SmartHire API Documentation

## Overview
The SmartHire API is a Node.js application that serves as the backend for the SmartHire project. It provides endpoints for managing user data, job listings, and resume documents. This API is designed to work seamlessly with the React Native client application.

## Project Goals
- To create a robust API that handles user authentication and job management.
- To ensure data is stored securely and efficiently using MongoDB.
- To provide a clear and easy-to-use interface for the client application.

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- MongoDB (local or cloud instance)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd smart-hire/api
   ```

2. Install the dependencies:
   ```
   npm install
   ```

### Running the API
1. Ensure your MongoDB server is running.
2. Start the API server:
   ```
   npm start
   ```

3. The API will be available at `http://localhost:3000`.

## API Endpoints
- **GET /api/users**: Retrieve a list of users.
- **POST /api/users**: Create a new user.
- **GET /api/jobs**: Retrieve a list of job listings.
- **POST /api/jobs**: Create a new job listing.
- **GET /api/resumes**: Retrieve a list of resumes.
- **POST /api/resumes**: Upload a new resume.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for details.