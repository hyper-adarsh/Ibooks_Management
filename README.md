# 📚 IBooks Management System

A full-stack **Book Management System** built with **React.js** (frontend) and **ASP.NET Core Web API** (backend), powered by **Microsoft SQL Server**. The system supports both **User** and **Admin** roles with comprehensive book browsing, cart, favorites, and order management features.

---

## 🚀 Features

### 👤 User Features
- Register and Login with BCrypt-hashed passwords
- Browse and search all available books
- View detailed book information
- Add books to Cart and place Orders
- Add books to Favorites / Wishlist
- View personal Order history
- Update personal Profile
- Contact and About Us pages
- Dark mode support

### 🛠️ Admin Features
- Admin Dashboard with analytics
- Manage Books (Add, Edit, Delete)
- View and manage all Orders
- Update order status
- Real-time updates via SignalR
- Admin Profile management

---

## 🛠️ Technologies

### Frontend
| Technology | Version |
|---|---|
| React.js | ^19.1.1 |
| Vite | ^7.1.2 |
| React Router DOM | ^7.9.1 |
| Tailwind CSS | ^4.1.12 |
| GSAP | ^3.14.2 |
| Framer Motion | ^12.23.12 |
| React Icons | ^5.5.0 |
| Axios | ^1.13.6 |
| React Toastify | ^11.0.5 |
| Lucide React | ^0.544.0 |
| Microsoft SignalR | ^10.0.0 |

### Backend
| Technology | Details |
|---|---|
| C# / ASP.NET Core Web API | .NET 8+ |
| ADO.NET | Direct SQL queries via SqlConnection |
| Microsoft SQL Server | SQLEXPRESS |
| BCrypt.Net | Password hashing |
| Swagger / OpenAPI | API documentation |
| CORS | Configured for React frontend |

### Database
| Detail | Value |
|---|---|
| Database Engine | Microsoft SQL Server |
| Instance | ADARSH\SQLEXPRESS |
| Database Name | Acadamicpro |
| Auth Mode | Windows Authentication (Integrated Security) |

---

## 📁 Project Structure

```
IBooks_Management/
│
├── Project1/                        # React Frontend (Vite)
│   ├── public/                      # Static assets & book images
│   │   └── newbooks/                # Book cover images
│   ├── src/
│   │   ├── assets/
│   │   │   ├── Admin/               # Admin panel components
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   ├── AdminPage.jsx
│   │   │   │   ├── AdminProfile.jsx
│   │   │   │   ├── ManageBooks.jsx
│   │   │   │   ├── Orders.jsx
│   │   │   │   └── SingelR.js
│   │   │   ├── Heropage/            # Main user-facing pages
│   │   │   │   ├── Firstpage.jsx
│   │   │   │   ├── HomePage.jsx
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Allbooks.jsx
│   │   │   │   ├── BookDetails.jsx
│   │   │   │   ├── Cart.jsx
│   │   │   │   ├── Profile.jsx
│   │   │   │   ├── Contact.jsx
│   │   │   │   ├── AboutUs.jsx
│   │   │   │   ├── Loader.jsx
│   │   │   │   ├── ImageUpload.jsx
│   │   │   │   └── ...
│   │   │   └── Loginpage/           # Authentication pages
│   │   │       ├── Login.jsx
│   │   │       ├── Singup.jsx
│   │   │       └── ForgotPassword.jsx
│   │   ├── App.jsx                  # Main App with routing
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── tailwind.config.js
│
├── backend/                         # ASP.NET Core Web API
│   └── backend/
│       └── backend/                 # Main project folder
│           ├── Controllers/
│           │   ├── AuthController.cs
│           │   ├── BooksController.cs
│           │   ├── FavoritesController.cs
│           │   └── OrdersController.cs
│           ├── models/
│           │   ├── Book.cs
│           │   ├── FavoriteDto.cs
│           │   ├── LoginDtocs.cs
│           │   ├── OrderDto.cs
│           │   └── RegisterDto.cs
│           ├── database/
│           │   └── user.cs          # Database access layer
│           ├── Properties/
│           ├── Program.cs
│           ├── appsettings.json
│           ├── appsettings.Development.json
│           └── backend.csproj
│
├── database/                        # Database documentation & scripts
│   ├── README.md
│   ├── schema.sql                   # Table creation scripts
│   └── stock_migration.sql          # Stock management migration
│
├── API_DOCUMENTATION.md             # Complete API reference
├── README.md                        # This file
└── .gitignore
```

---

## ⚙️ Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [.NET SDK 8+](https://dotnet.microsoft.com/download)
- [SQL Server Express](https://www.microsoft.com/en-us/sql-server/sql-server-downloads) (or full SQL Server)
- [SQL Server Management Studio (SSMS)](https://learn.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms)
- Git

---

### 1. Clone the Repository

```bash
git clone https://github.com/hyper-adarsh/Ibooks_Management.git
cd Ibooks_Management
```

---

### 2. Database Setup

1. Open **SQL Server Management Studio (SSMS)**
2. Connect to your SQL Server instance (`ADARSH\SQLEXPRESS` or your instance)
3. Run the scripts in the `database/` folder in order:
   - `database/schema.sql` — Creates all tables
   - `database/stock_migration.sql` — Adds stock management columns

See [`database/README.md`](database/README.md) for detailed database setup instructions.

---

### 3. Backend Setup (ASP.NET Core)

1. Navigate to the backend project:
   ```bash
   cd backend/backend/backend
   ```

2. Update `appsettings.json` with your SQL Server connection string:
   ```json
   {
     "ConnectionStrings": {
       "Connection": "Data Source=YOUR_SERVER\\SQLEXPRESS;Initial Catalog=Acadamicpro;Integrated Security=True;TrustServerCertificate=True"
     }
   }
   ```
   > Replace `YOUR_SERVER` with your machine name or SQL Server instance.

3. Restore NuGet packages and run:
   ```bash
   dotnet restore
   dotnet run
   ```

4. The API will start at: `https://localhost:7xxx` or `http://localhost:5xxx`
5. Swagger UI is available at: `https://localhost:PORT/swagger`

---

### 4. Frontend Setup (React + Vite)

1. Navigate to the frontend:
   ```bash
   cd Project1
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser at: `http://localhost:5173`

> **Note:** Ensure the backend API is running before starting the frontend. The frontend is configured to call the API at `https://localhost:PORT`. Check the API base URL in the frontend components if needed.

---

## 🔧 Configuration

### Backend Connection String

The backend uses Windows Authentication by default. To configure:

**`backend/backend/backend/appsettings.json`:**
```json
{
  "ConnectionStrings": {
    "Connection": "Data Source=ADARSH\\SQLEXPRESS;Initial Catalog=Acadamicpro;Integrated Security=True;TrustServerCertificate=True"
  }
}
```

For SQL Server Authentication (username/password), use:
```
Server=YOUR_SERVER;Database=Acadamicpro;User Id=YOUR_USER;Password=YOUR_PASSWORD;TrustServerCertificate=True;
```

---

## 📖 API Documentation

See the complete API reference in [`API_DOCUMENTATION.md`](API_DOCUMENTATION.md).

The backend also exposes **Swagger UI** when running in Development mode at:
```
https://localhost:PORT/swagger
```

---

## 🗄️ Database

- **Database Name:** `Acadamicpro`
- **SQL Server Instance:** `ADARSH\SQLEXPRESS`
- **Authentication:** Windows Integrated Security

See [`database/README.md`](database/README.md) for schema details and setup instructions.

---

## 👨‍💻 Developer

**Adarsha T.**

- 🐙 GitHub: [https://github.com/hyper-adarsh](https://github.com/hyper-adarsh)
- 💼 LinkedIn: [https://www.linkedin.com/in/adarsha-t-04666236b/](https://www.linkedin.com/in/adarsha-t-04666236b/)

---

## 📄 License

This project is for academic and educational purposes.
