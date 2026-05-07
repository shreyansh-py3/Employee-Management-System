# Employee Management System

A simple and professional Employee Management System built with Node.js, Express, MongoDB, and EJS.

---

## Features

- **Admin Authentication**: Secure login for administrators.
- **Employee Management**: Add, edit, delete, and search employees.
- **Responsive UI**: Built with EJS templates and custom CSS for a clean and professional look.

---

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Frontend**: EJS (Embedded JavaScript Templates)
- **Authentication**: JSON Web Tokens (JWT)
- **Environment Management**: dotenv

---

## Getting Started

Follow these steps to set up and run the project locally:

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/employee-management-system.git
cd employee-management-system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root and add the following:

```env
MONGO_URI=mongodb://localhost:27017/EMS_db
PORT=3000
ACCESS_TOKEN_SECRET=change_this_to_a_long_random_secret
ACCESS_TOKEN_EXPIRY=1d
ADMIN_EMAIL=admin@ems.com
ADMIN_PASSWORD=admin123
```

### 4. Start the Application

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

### 5. Open in Browser

Visit [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```plaintext
server.js
src/
  app.js
  controllers/
    admin.controller.js
  db/
    db.js
  middlewares/
  models/
  routes/
  templates/
    views/
      partials/
public/
  css/
  js/
```

---

## Notes

- **Admin Credentials**: The admin login uses `ADMIN_EMAIL` and `ADMIN_PASSWORD` from the `.env` file.
- **MongoDB**: Ensure MongoDB is running locally or update `MONGO_URI` for a remote database.
- **Security**: Change the default secrets and credentials before deploying to production.

---

## License

This project is licensed under the ISC License.

---

## Author

Made with ❤️ by Ayush.(@ayuuush08)--->instagram
