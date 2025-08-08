
## README.md

```markdown
# Complete REST API with Node.js, Express & MongoDB

A full-featured REST API built with Node.js, Express.js, and MongoDB featuring JWT authentication, email verification, password management, and CRUD operations.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)

## 🚀 Features

### Authentication & Security
- **User Registration** with email validation
- **Secure Login** with JWT tokens
- **Email Verification** with time-limited codes
- **Password Reset** functionality
- **Password Hashing** using bcryptjs
- **Input Validation** with Joi
- **Security Headers** with Helmet
- **CORS Protection**

### User Management
- User signup/signin/signout
- Email verification system
- Forgot password with email codes
- Account verification status tracking

### Posts System
- **CRUD Operations** for posts
- **User Association** with posts
- **Protected Routes** requiring authentication

### Additional Features
- **Cookie-based Authentication**
- **Environment Configuration**
- **Error Handling**
- **Auto-restart** in development mode
- **Email Integration** with Nodemailer

## 🛠️ Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Password Security**: bcryptjs
- **Email Service**: Nodemailer (Gmail)
- **Validation**: Joi
- **Security**: Helmet, CORS
- **Development**: Nodemon (auto-restart)

## 📁 Project Structure

```
├── controllers/
│   └── authController.js     # Authentication logic
├── middlewares/
│   ├── validator.js          # Input validation schemas
│   └── sendMail.js          # Email sending utility
├── models/
│   ├── usersModel.js        # User schema
│   └── postsModel.js        # Posts schema
├── routers/
│   └── authRouter.js        # Authentication routes
├── utils/
│   └── hashing.js           # Password & code hashing utilities
├── .env                     # Environment variables (not included)
├── .gitignore              # Git ignore file
├── index.js                # Main server file
└── package.json            # Dependencies & scripts
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Gmail account for email services

### 1. Clone the Repository
```
git clone https://github.com/cybertron1408/nodejs-express-mongodb-api.git
cd nodejs-express-mongodb-api
```

### 2. Install Dependencies
```
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:

```
PORT=8000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/your-database
TOKEN_SECRET=your-jwt-secret-key
HMAC_VERIFICATION_CODE_SECRET=your-hmac-secret
NODE_CODE_SENDING_EMAIL_ADDRESS=your-gmail@gmail.com
NODE_CODE_SENDING_EMAIL_PASSWORD=your-app-password
NODE_ENV=development
```

### 4. MongoDB Setup
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Add your IP address to network access
4. Create a database user
5. Get your connection string and add it to `.env`

### 5. Gmail App Password Setup
1. Enable 2-factor authentication on your Gmail
2. Go to Google Account → Security → App passwords
3. Generate an app password for this project
4. Add it to your `.env` file

## 🚀 Running the Application

### Development Mode
```
npm run dev
```

### Production Mode
```
npm start
```

The server will start on `http://localhost:8000`

## 📚 API Endpoints

### Authentication Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/signup` | Register new user | No |
| POST | `/api/signin` | User login | No |
| POST | `/api/signout` | User logout | Yes |
| PATCH | `/api/send-verification-code` | Send verification email | Yes |
| PATCH | `/api/verify-verification-code` | Verify account | Yes |

### Request Examples

#### User Registration
```
POST /api/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

#### User Login
```
POST /api/signin
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

#### Send Verification Code
```
PATCH /api/send-verification-code
Content-Type: application/json

{
  "email": "user@example.com"
}
```

#### Verify Account
```
PATCH /api/verify-verification-code
Content-Type: application/json

{
  "email": "user@example.com",
  "providedCode": 12345
}
```

## 🔒 Security Features

- **JWT Token Authentication** with HTTP-only cookies
- **Password Hashing** using bcryptjs with salt rounds
- **Input Validation** using Joi schemas
- **Email Verification** with time-limited codes (5 minutes)
- **HMAC Code Hashing** for verification codes
- **CORS Protection** for cross-origin requests
- **Security Headers** using Helmet middleware

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port | Yes |
| `MONGO_URI` | MongoDB connection string | Yes |
| `TOKEN_SECRET` | JWT signing secret | Yes |
| `HMAC_VERIFICATION_CODE_SECRET` | HMAC secret for codes | Yes |
| `NODE_CODE_SENDING_EMAIL_ADDRESS` | Sender email | Yes |
| `NODE_CODE_SENDING_EMAIL_PASSWORD` | Gmail app password | Yes |
| `NODE_ENV` | Environment mode | Yes |

## 🧪 Testing the API

Use Postman, Thunder Client, or curl to test the endpoints:

```
# Test signup
curl -X POST http://localhost:8000/api/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"TestPass123!"}'

# Test signin
curl -X POST http://localhost:8000/api/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"TestPass123!"}'
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📈 Future Enhancements

- [ ] Add comprehensive post CRUD operations
- [ ] Implement pagination for posts
- [ ] Add user profile management
- [ ] Implement file upload functionality
- [ ] Add unit and integration tests
- [ ] API documentation with Swagger/OpenAPI
- [ ] Rate limiting implementation
- [ ] Logging with Winston
- [ ] Docker containerization

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**cybertron1408**
- GitHub: [@cybertron1408](https://github.com/cybertron1408)
- Project Repository: [nodejs-express-mongodb-api](https://github.com/cybertron1408/nodejs-express-mongodb-api)

## 🙏 Acknowledgments

- Tutorial by [Programming with Adil](https://www.youtube.com/@programmingwithadil)
- Original tutorial: [Build a Complete API with Node.js, Express & MongoDB](https://www.youtube.com/watch?v=EMv8pc5Xo88)
- MongoDB Atlas for database hosting
- Nodemailer for email functionality

## 🐛 Issues & Support

If you encounter any issues or have questions, please [open an issue](https://github.com/cybertron1408/nodejs-express-mongodb-api/issues) on GitHub.

---

⭐ Star this repository if you found it helpful!
```

