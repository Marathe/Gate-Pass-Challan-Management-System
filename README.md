# Gate Pass & Challan Management System

Enterprise-grade ERP application for managing gate passes, challans, suppliers, and returnable items.

## 🎯 Features

- **Dashboard**: Real-time statistics and analytics
- **Gate Pass Management**: Create, manage, and track gate passes
- **Challan System**: Digital challan generation and tracking
- **Supplier Master**: Comprehensive supplier database management
- **Item Master**: Product inventory and cataloging
- **Rate History**: Track item pricing over time
- **Returnable Tracker**: Monitor returnable items and due dates
- **Reports**: Monthly and supplier-wise analytics
- **User Management**: Role-based access control
- **JWT Authentication**: Secure token-based authentication

## 🏗️ Technology Stack

### Frontend
- **React 18** - UI library
- **Material-UI (MUI)** - Component library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Recharts** - Charts and graphs
- **React Hook Form** - Form management
- **Zustand** - State management

### Backend
- **Spring Boot 3.1** - Framework
- **Spring Security** - Authentication & Authorization
- **JWT** - Token-based security
- **Spring Data JPA** - ORM
- **PostgreSQL** - Database
- **Lombok** - Code generation

## 📋 Project Structure

```
.
├── frontend/                 # React application
│   ├── src/
│   │   ├── api/             # API integration
│   │   ├── components/      # Reusable components
│   │   ├── layouts/         # Layout components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   ├── context/         # Context API
│   │   ├── utils/           # Utility functions
│   │   └── App.jsx
│   ├── public/              # Static files
│   └── package.json
│
└── backend/                 # Spring Boot application
    ├── src/main/java/com/erp/gatepass/
    │   ├── controller/      # REST controllers
    │   ├── service/         # Business logic
    │   ├── repository/      # Data access
    │   ├── entity/          # JPA entities
    │   ├── dto/             # Data transfer objects
    │   ├── config/          # Configuration
    │   ├── security/        # Security config
    │   └── GatePassSystemApplication.java
    ├── resources/
    │   └── application.yml  # Configuration
    └── pom.xml              # Maven configuration
```

## 🚀 Quick Start

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Access at: `http://localhost:3000`

### Backend Setup

1. **Prerequisites**
   - Java 17+
   - PostgreSQL 12+
   - Maven 3.8+

2. **Database Setup**
   ```bash
   createdb gate_pass_db
   psql -U postgres -d gate_pass_db -f database_schema.sql
   ```

3. **Environment Configuration**
   ```bash
   cd backend
   # Update application.yml with your database credentials
   ```

4. **Run Backend**
   ```bash
   mvn spring-boot:run
   ```

Access API at: `http://localhost:8080/api`

## 📖 API Documentation

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Suppliers
- `GET /api/suppliers` - List all suppliers
- `GET /api/suppliers/active` - List active suppliers
- `GET /api/suppliers/{id}` - Get supplier by ID
- `POST /api/suppliers` - Create supplier
- `PUT /api/suppliers/{id}` - Update supplier
- `DELETE /api/suppliers/{id}` - Delete supplier

### Items
- `GET /api/items` - List all items
- `GET /api/items/active` - List active items
- `GET /api/items/{id}` - Get item by ID
- `POST /api/items` - Create item
- `PUT /api/items/{id}` - Update item
- `DELETE /api/items/{id}` - Delete item

## 🔐 Default Credentials

```
Email: admin@company.com
Password: admin123
```

## 📝 Environment Variables

### Backend (application.yml)
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/gate_pass_db
    username: postgres
    password: your_password

jwt:
  secret: your-super-secret-key-here-change-in-production
  expiration: 86400000

cors:
  allowed-origins: http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8080/api
```

## 🎨 UI Features

- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Professional Charts**: Recharts for data visualization
- **Material Design**: Modern and clean UI
- **Smooth Animations**: Enhanced user experience
- **Role-Based Access**: Admin, Manager, User roles

## 📊 Database Schema

### Tables
- `users` - User accounts and authentication
- `suppliers` - Supplier information
- `items` - Product catalog
- `item_rate_history` - Price tracking
- `gate_pass` - Gate pass records
- `gate_pass_items` - Items in each gate pass
- `challans` - Challan records
- `returnable_items` - Returnable tracking

## 🔒 Security Features

- JWT token-based authentication
- Role-based access control (RBAC)
- CORS configuration
- Password encryption with BCrypt
- Secure API endpoints
- Input validation and sanitization

## 📱 Responsive Breakpoints

- **Mobile**: xs (0px), sm (600px)
- **Tablet**: md (960px)
- **Desktop**: lg (1280px), xl (1920px)

## 🚀 Deployment

### Docker Setup

```bash
docker-compose up -d
```

### Production Build

**Frontend**
```bash
cd frontend
npm run build
```

**Backend**
```bash
cd backend
mvn clean package -DskipTests
java -jar target/gate-pass-system-1.0.0.jar
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Material-UI Documentation](https://mui.com)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)
- [JWT Documentation](https://jwt.io)

## 🤝 Contributing

Contributions are welcome! Please follow the existing code style and conventions.

## 📄 License

MIT License - feel free to use this project for commercial and personal purposes.

## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Happy Coding! 🎉**
