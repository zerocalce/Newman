# Diamond Admin API Mock Server 💎

A robust Node.js/Express mock server that simulates the Diamond Admin API. This project provides a fully functional backend for development and testing, featuring authentication, user management, and inventory statistics endpoints, along with comprehensive API documentation.

## 🚀 Features

- **Mock Authentication**: Simulate login and token refresh flows with JWT-like responses.
- **User Management**: Perform CRUD operations (List, Create, Delete) on in-memory user data.
- **Inventory Stats**: Retrieve detailed diamond inventory statistics.
- **Interactive Documentation**: Built-in HTML API documentation generated via Newman.
- **Vercel Ready**: Configured for seamless deployment to Vercel's serverless platform.
- **Dashboard**: A clean landing page to view server status and available endpoints.

## 📋 Prerequisites

Ensure you have the following installed on your machine:

- [Node.js](https://nodejs.org/) (v14.0.0 or higher)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)
- [Git](https://git-scm.com/)

## 🛠️ Installation

1.  **Clone the repository**
    ```bash
    git clone <your-repo-url>
    cd postman
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

## 🏃‍♂️ Usage

### Starting the Local Server

Run the following command to start the server on port `8086`:

```bash
node server.js
```

You should see the following output:
```
Mock API server running at http://localhost:8086
```

### Accessing the Interface

- **Dashboard**: Open [http://localhost:8086](http://localhost:8086) to view the server status and endpoints.
- **API Documentation**: Open [http://localhost:8086/api-docs.html](http://localhost:8086/api-docs.html) for detailed request/response examples.

## 🔌 API Endpoints

The mock server exposes the following endpoints under the `/v1` prefix:

### Authentication
- `POST /v1/auth/login` - Authenticate an admin user.
- `POST /v1/auth/refresh` - Refresh an access token.

### Users
- `GET /v1/users` - Retrieve a paginated list of users.
- `POST /v1/users` - Create a new user.
- `DELETE /v1/users/:id` - Delete a user by ID.

### Diamonds
- `GET /v1/diamonds/inventory` - Get inventory statistics.

## 🧪 Testing with Postman

A Postman collection is included in the repository to help you test the API immediately.

1.  Open Postman.
2.  Import the file `Diamond Admin API Local 8086.json`.
3.  Run the requests against your local server.

## ☁️ Deployment

This project is configured for easy deployment on [Vercel](https://vercel.com/).

1.  Install the Vercel CLI:
    ```bash
    npm i -g vercel
    ```
2.  Deploy from the root directory:
    ```bash
    vercel
    ```

Alternatively, push your code to a Git repository and import it directly into the Vercel dashboard. The included `vercel.json` handles the configuration automatically.

## 📂 Project Structure

```
postman/
├── public/
│   └── api-docs.html          # Generated API documentation
├── Diamond Admin API...json   # Postman collections for testing
├── server.js                  # Main Express server application
├── vercel.json                # Vercel deployment configuration
├── package.json               # Project dependencies and scripts
└── README.md                  # Project documentation
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 📞 Contact

For support or queries, please open an issue in the repository or contact the maintainer.
