# Ace Tennis Academy

Web Programming Project - Tennis Academy Management System

## Project Description

Ace Tennis Academy is a Tennis Academy Management System developed for the IT 2001 Web Programming course.

The application allows students, coaches and administrators to manage tennis training sessions, courts, coaches, bookings and personal profiles.

## Live Deployment

The application is deployed on Amazon Web Services (AWS) using an EC2 instance.

| Resource | URL |
|----------|-----|
| Live Application | https://16.16.206.134/app/ |
| Backend REST API | https://16.16.206.134/ |
| Swagger UI | https://16.16.206.134/docs |
| OpenAPI JSON | https://16.16.206.134/openapi.json |

### Hosting Environment

- Amazon Web Services (AWS EC2)
- Instance type: t3.small
- Region: Europe (Stockholm)
- Ubuntu Server 26.04 LTS
- Apache 2.4
- PHP 8.5
- MariaDB 11.8
- Composer
- Let's Encrypt HTTPS
- Certbot automatic certificate renewal

The frontend, backend and database are hosted on the AWS EC2 instance.

The application communicates with the hosted database through PDO using a dedicated database user.

The OpenWeatherMap API integration is available in the deployed application.

## Technologies

- HTML5
- CSS3
- JavaScript
- PHP 8.5
- FlightPHP
- MySQL / MariaDB
- PDO
- Composer
- JWT (firebase/php-jwt)
- swagger-php
- OpenAPI and Swagger UI
- OpenWeatherMap API
- XAMPP
- Apache
- Ubuntu Server
- AWS EC2
- Let's Encrypt

## User Roles

### Student

- Register and log in.
- View coaches and tennis courts.
- Browse training sessions.
- Create training session bookings.
- View and cancel personal bookings.
- Update personal profile.
- View dashboard statistics and weather information.

### Coach

- Log in.
- View coaches, courts and training sessions.
- View dashboard and weather information.
- Update personal profile.

### Administrator

- Manage users.
- Manage coaches.
- Manage tennis courts.
- Manage training sessions.
- Manage all bookings.
- Perform CRUD operations for all five database entities.
- View dashboard statistics and weather information.
- Update personal profile.

## Project Architecture

The application follows a layered architecture:

Frontend -> REST API -> Services -> DAOs -> MySQL / MariaDB

The frontend communicates with the backend using asynchronous HTTP requests and JSON responses.

### Frontend MVC Architecture

The frontend is organized into controllers, services and views.

- Controllers handle user interactions, forms and page functionality.
- Services handle API communication and authentication.
- Views contain HTML page templates.
- app.js manages SPA navigation and page loading.

Frontend controllers communicate with the backend through frontend services.

The REST client automatically selects the appropriate API address for local development and online deployment.

### Backend Architecture

- Routes handle HTTP requests and responses.
- Services implement business logic and validation.
- DAOs communicate with the database using prepared statements.
- Middleware handles authentication, authorization, logging, CORS and error handling.
- WeatherService handles external weather API communication.

### Project Structure

```text
ace-tennis-academy/
|-- backend/
|   |-- config/
|   |-- dao/
|   |-- docs/
|   |-- logs/
|   |-- middleware/
|   |-- public/
|   |-- routes/
|   |-- services/
|   |-- utils/
|   |-- composer.json
|   |-- composer.lock
|-- frontend/
|   |-- assets/
|   |-- css/
|   |-- js/
|   |   |-- controllers/
|   |   |   |-- admin.js
|   |   |   |-- auth-controller.js
|   |   |   |-- bookings.js
|   |   |   |-- catalog.js
|   |   |   |-- dashboard.js
|   |   |   |-- profile.js
|   |   |-- services/
|   |   |   |-- academy-service.js
|   |   |   |-- auth-service.js
|   |   |   |-- rest-client.js
|   |   |-- app.js
|   |-- views/
|   |-- index.html
|-- docs/
|   |-- erd.png
|   |-- AI_LOG.md
|-- ace_tennis_academy.sql
|-- AGENTS.md
|-- .gitignore
|-- README.md
```

## Database

The relational database is named `ace_tennis_academy`.

It contains five related tables:

1. users
2. coaches
3. courts
4. training_sessions
5. bookings

The database uses primary keys and foreign keys to maintain data integrity.

Database operations use PDO prepared statements.

The ERD is available in `docs/erd.png`.

The deployed application uses MariaDB hosted on the AWS EC2 instance.

## Local Installation

### 1. Clone the repository

```powershell
git clone https://github.com/emiralispahic-web/ace-tennis-academy.git
cd ace-tennis-academy
```

Open the project folder in Visual Studio Code.

### 2. Configure the database

- Start Apache and MySQL in XAMPP.
- Open http://localhost/phpmyadmin.
- Create the database `ace_tennis_academy` if necessary.
- Import `ace_tennis_academy.sql`.

### 3. Configure the backend

Copy `backend/config/config.example.php` to `backend/config/config.php`.

Configure the database credentials, OpenWeatherMap API key, weather city, JWT secret and token expiration.

Generate a secure JWT secret using:

```powershell
php -r "echo bin2hex(random_bytes(32)), PHP_EOL;"
```

Store the generated secret in the private configuration file.

The JWT expiration is 3600 seconds.

Never commit the real configuration file, database credentials, JWT secret or API key.

### 4. Install dependencies

From the project root:

```powershell
cd backend
composer install
cd ..
```

### 5. Start the backend

```powershell
php -S localhost:8000 -t backend/public backend/public/index.php
```

### 6. Start the frontend

Open a separate terminal from the project root:

```powershell
php -S localhost:5500 -t frontend
```

### 7. Open the application

| Resource | URL |
|----------|-----|
| Frontend | http://localhost:5500 |
| Backend | http://localhost:8000 |
| Swagger UI | http://localhost:8000/docs |
| OpenAPI JSON | http://localhost:8000/openapi.json |

## Test Accounts

The application provides sample accounts for different user roles.

| Account | Email | Role |
|---------|-------|------|
| Administrator | admin@acetennis.test | admin |
| Coach | marko@acetennis.test | coach |
| Student | emir@acetennis.test | student |

### Local Test Accounts

If necessary, configure a local test password by generating a password hash using PHP:

```powershell
php -r "echo password_hash('REPLACE_WITH_LOCAL_PASSWORD', PASSWORD_DEFAULT), PHP_EOL;"
```

Update the `password_hash` field of the appropriate local test account in phpMyAdmin with the generated hash.

Students can also create an account directly through the registration page.

### Online Test Accounts

The deployed application uses separate passwords for its demonstration accounts.

Online test passwords are provided privately to the course instructor for project evaluation.

Local test passwords are not used in the deployed environment.

Database credentials, JWT secrets, SSH private keys and external API keys are not included in the repository.

## REST API

| Resource | GET | POST | PUT | DELETE |
|----------|-----|------|-----|--------|
| Users | /users, /users/{id} | /users | /users/{id} | /users/{id} |
| Coaches | /coaches, /coaches/{id} | /coaches | /coaches/{id} | /coaches/{id} |
| Courts | /courts, /courts/{id} | /courts | /courts/{id} | /courts/{id} |
| Training Sessions | /training-sessions, /training-sessions/{id} | /training-sessions | /training-sessions/{id} | /training-sessions/{id} |
| Bookings | /bookings, /bookings/{id} | /bookings | /bookings/{id} | /bookings/{id} |

### Additional Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Student registration |
| POST | /auth/login | Login and JWT generation |
| GET | /profile | Retrieve authenticated user's profile |
| PUT | /profile | Update authenticated user's profile |
| GET | /weather | Retrieve current weather |

## Authentication and Authorization

Authentication uses JSON Web Tokens (JWT).

After successful login, the backend returns a JWT token and user information.

Protected requests require:

```text
Authorization: Bearer <token>
```

Passwords are hashed using PHP `password_hash()` and verified using `password_verify()`.

Password hashes are excluded from API responses.

Public registration always creates a student account.

Role-based middleware controls access to protected endpoints.

Students can access only their own bookings and cannot confirm or permanently delete bookings.

Profile updates are restricted to full name, email and phone number.

## Form Validation

The application implements validation on both the frontend and backend.

### Frontend Validation

- Required form fields.
- Email format validation.
- Password length validation.
- Registration form validation.
- Profile form validation.
- Administrator form validation.
- Training session start and end time validation.
- User-friendly validation error messages.

### Backend Validation

- Required user information.
- Valid and unique email addresses.
- Password length and format restrictions.
- Valid user roles.
- Coach profile validation.
- Positive court prices.
- Valid training session dates and times.
- Prevention of overlapping training sessions.
- Prevention of duplicate bookings.
- Booking capacity validation.
- Profile update restrictions.

Backend validation remains responsible for enforcing business rules and protecting database integrity.

## Middleware

The backend implements:

- AuthMiddleware - verifies JWT tokens.
- RoleMiddleware - enforces role-based authorization.
- LoggingMiddleware - records request information.
- ErrorMiddleware - processes exceptions and returns JSON errors.
- CorsMiddleware - enables communication between the local frontend and backend.

## Logging

Application logs are stored in:

- backend/logs/info.log
- backend/logs/error.log

Logging includes:

- HTTP requests
- HTTP status codes
- Request duration
- Authenticated user ID and role
- Successful registrations and logins
- Failed authentication attempts
- Forbidden requests
- External API requests and failures
- Unhandled exceptions

Passwords, JWT tokens and API keys must not be written to logs.

Runtime logs are excluded from Git.

## External API

OpenWeatherMap provides current weather information for Sarajevo.

The weather endpoint returns temperature, feels-like temperature, humidity, weather conditions and wind speed.

The integration includes request timeouts, response validation and error logging.

An external API failure returns HTTP 503 with a user-friendly error message.

The weather integration works in both local and hosted environments.

## API Documentation

The API is documented using swagger-php and Swagger UI.

Swagger supports JWT Bearer authentication through the Authorize button.

Documentation includes CRUD endpoints, authentication, profile management, request schemas, response schemas and access requirements.

### Local Documentation

http://localhost:8000/docs

### Online Documentation

https://16.16.206.134/docs

The OpenAPI server URL is relative, allowing the same documentation to work locally and online.

## Deployment Configuration

The application is deployed on AWS EC2 using Apache, PHP and MariaDB.

The Apache document root is configured to serve `backend/public`.

The frontend is available under `/app/`.

This configuration separates publicly accessible application files from private backend configuration and database files.

The deployed environment uses:

- HTTPS encryption.
- Automatic HTTP to HTTPS redirection.
- A Let's Encrypt certificate.
- Automatic certificate renewal through Certbot.
- A dedicated database user with limited permissions.
- Separate deployment passwords and JWT secret.
- SSH key-based server access.
- Restricted SSH access.
- A database that is not directly exposed to the public internet.

Apache uses `CGIPassAuth On` to forward Authorization headers to PHP.

PCRE JIT is disabled for Apache PHP to resolve a compatibility issue with FlightPHP routing on Ubuntu 26.04.

## Testing

The application was tested locally using:

- PHP CLI
- PowerShell and curl
- Postman
- Swagger UI
- Browser developer tools
- phpMyAdmin
- Manual frontend testing

Local testing covered:

- CRUD operations for all five entities.
- Registration and login.
- Invalid passwords.
- Missing and invalid JWT tokens.
- Administrator and student access restrictions.
- Booking ownership and cancellation.
- Profile updates.
- Frontend and backend validation.
- Logging and error handling.
- Successful and failed weather API requests.
- Frontend and backend integration.

Temporary local CRUD test records were removed after testing.

### Deployment Testing

The deployed application was checked using:

- Apache configuration validation.
- PHP syntax validation.
- Composer platform requirements.
- MariaDB database connectivity.
- HTTPS certificate verification.
- HTTPS certificate renewal simulation.
- Online frontend navigation.
- Online administrator login.
- JWT authentication.
- Protected dashboard API requests.
- Online Weather API requests.
- Online Swagger documentation.

The frontend, backend and hosted database successfully communicate in the AWS environment.

## Development Milestones

### Milestone 1 - Static Frontend

- SPA navigation and responsive design.
- Static page templates.
- Initial ERD and project structure.

### Milestone 2 - Database and DAO Layer

- MySQL database.
- Five related entities.
- PDO database access.
- DAO CRUD operations and testing.

### Milestone 3 - Business Logic and REST API

- Service layer and business validation.
- FlightPHP REST API.
- OpenAPI documentation.
- External weather API integration.

### Milestone 4 - Authentication and Frontend Integration

- JWT authentication.
- Role-based authorization.
- Authentication, authorization, logging and error middleware.
- Dynamic frontend connected to the REST API.
- Dynamic dashboard and live weather.
- Student booking management.
- Personal profile management.
- Administrator CRUD panel for all five entities.
- Updated API and project documentation.

### Milestone 5 - Frontend MVC, Validation and Deployment

- Frontend MVC architecture.
- Dedicated frontend controllers, services and views.
- Authentication controller.
- Frontend and backend form validation.
- Dynamic API configuration for local and hosted environments.
- AWS EC2 deployment.
- Hosted MariaDB database.
- Apache web server configuration.
- HTTPS and automatic certificate renewal.
- Online JWT authentication.
- Online external Weather API integration.
- Online Swagger documentation.
- Deployment testing.
- Updated project documentation.

## AI Assistance

AI assistance was used for implementation guidance, code suggestions, troubleshooting, deployment and documentation.

Suggested changes were reviewed and implemented during project development.

The AI usage log is available in `docs/AI_LOG.md`.