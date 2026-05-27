# Setup Instructions

## Prerequisites

- Node.js 16+
- Java 17+
- PostgreSQL 12+
- Maven 3.8+

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Update `.env` if needed:
```
REACT_APP_API_URL=http://localhost:8080/api
```

### 3. Start Development Server
```bash
npm start
```

Access at: `http://localhost:3000`

## Backend Setup

### 1. Database Setup
```bash
# Create database
createdb gate_pass_db

# Run schema
psql -U postgres -d gate_pass_db -f database_schema.sql
```

### 2. Configure Application
Edit `backend/src/main/resources/application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/gate_pass_db
    username: postgres
    password: your_password
```

### 3. Run Backend
```bash
cd backend
mvn spring-boot:run
```

Access API at: `http://localhost:8080/api`

## Using Docker Compose

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Backend on port 8080
- Frontend on port 3000

## Default Credentials

**Email:** admin@company.com  
**Password:** admin123

## Testing API

```bash
# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@company.com","password":"admin123"}'

# Get Suppliers
curl -X GET http://localhost:8080/api/suppliers \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Build for Production

### Frontend
```bash
cd frontend
npm run build
```

### Backend
```bash
cd backend
mvn clean package -DskipTests
java -jar target/gate-pass-system-1.0.0.jar
```

## Troubleshooting

### Port Already in Use
```bash
# Frontend (change port in package.json)
# Backend (change port in application.yml)
```

### Database Connection Error
- Check PostgreSQL is running
- Verify credentials in application.yml
- Ensure database exists: `createdb gate_pass_db`

### CORS Issues
- Update `allowed-origins` in application.yml
- Ensure frontend URL matches

## Documentation

See `README.md` for detailed API documentation and features.
