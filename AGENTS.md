# AI Agent Instructions - Ace Tennis Academy

## Project Overview

Ace Tennis Academy is a Tennis Academy Management System developed for the IT 2001 Web Programming course.

The application supports students, coaches and administrators.

The application is deployed on AWS EC2 and supports both local development and online usage.

## Technology Stack

- Frontend: HTML, CSS and JavaScript
- Backend: PHP 8.5 and FlightPHP
- Database: MySQL / MariaDB using PDO
- Dependency Management: Composer
- Authentication: JWT using firebase/php-jwt
- Documentation: swagger-php and OpenAPI
- External API: OpenWeatherMap
- Local Environment: XAMPP and PHP development servers
- Hosting: AWS EC2
- Operating System: Ubuntu Server 26.04 LTS
- Web Server: Apache
- HTTPS: Let's Encrypt and Certbot

## Project Architecture

The backend follows a layered architecture:

Routes -> Services -> DAOs -> MySQL / MariaDB

- Routes handle HTTP requests and JSON responses.
- Services implement business logic and validation.
- DAOs handle database operations using prepared statements.
- Middleware handles authentication, authorization, logging, CORS and errors.
- External API requests are handled by WeatherService.
- Routes must not communicate directly with DAOs.
- Database access must remain separated from business logic.

## Frontend Architecture

The frontend follows an MVC-based architecture organized into controllers, services and views.

- frontend/index.html is the SPA entry point.
- frontend/js/app.js handles navigation and page loading.
- frontend/js/services/ handles communication with the backend.
- frontend/js/controllers/ handles user interactions and page logic.
- frontend/views/ contains HTML page templates.
- frontend/css/style.css contains application styles.

### Frontend Controllers

- auth-controller.js handles login and registration forms.
- dashboard.js manages the dashboard.
- catalog.js manages coaches, courts and training sessions.
- bookings.js manages bookings.
- profile.js manages personal profiles.
- admin.js manages administrator CRUD operations.

### Frontend Services

- rest-client.js handles HTTP requests and API responses.
- auth-service.js handles authentication and session information.
- academy-service.js handles academy API operations.

Frontend controllers must communicate with the backend through frontend services.

Do not make direct backend API requests from controllers or HTML views.

Maintain the separation between application logic, API communication and presentation.

The authentication controller must be loaded before app.js.

The REST client must support both local and hosted environments.

## Development Rules

1. Keep frontend and backend code separated.
2. Maintain readable and reusable code.
3. Use asynchronous HTTP requests for database-backed frontend functionality.
4. Do not use hardcoded demonstration data instead of real API responses.
5. Validate input on both the frontend and backend.
6. Use PDO prepared statements.
7. Preserve responsive frontend design.
8. Keep documentation updated.
9. Document AI assistance in docs/AI_LOG.md.
10. Verify generated code before committing.
11. Preserve compatibility with local development and AWS deployment.
12. Do not modify third-party libraries inside the vendor directory.

## Database

Database name: ace_tennis_academy

Entities:

- users
- coaches
- courts
- training_sessions
- bookings

Maintain foreign key relationships and database integrity.

Do not disable foreign key checks to bypass validation errors.

Use prepared statements for database operations.

Keep local and hosted database configurations separate.

The deployed backend must use a dedicated database account rather than the database root user.

Do not expose the hosted database directly to the public internet.

## Authentication Rules

- Hash passwords before database storage.
- Never expose password hashes in API responses.
- Verify JWT tokens before processing protected requests.
- Obtain the authenticated user ID from middleware.
- Do not trust user IDs or roles submitted by unauthenticated clients.
- Public registration must create student accounts only.
- Handle missing, invalid and expired JWT tokens with HTTP 401.
- Return HTTP 403 when access is forbidden.
- Use separate JWT secrets for local and hosted environments.

## Authorization Rules

Administrator:

- Full CRUD access to all five entities.

Student:

- Read access to coaches, courts and training sessions.
- Create personal bookings.
- View and cancel personal bookings only.
- Cannot confirm or permanently delete bookings.

Coach:

- Read access to coaches, courts and training sessions.
- No booking management access.

All authenticated users can access their own profile and weather information.

Profile updates must not allow role changes or modifications to other accounts.

Frontend role restrictions must not replace backend authorization checks.

## Business Rules

- User emails must be valid and unique.
- User names must not be empty or contain only whitespace.
- Passwords must satisfy the required length restrictions.
- Coach profiles must belong to users with the coach role.
- Coach specialization must not be empty.
- Court prices must be positive.
- Training sessions must have valid dates and times.
- Training session end time must be later than start time.
- Courts and coaches cannot have overlapping sessions.
- Only students can be assigned bookings.
- Duplicate bookings are not allowed.
- Pending and confirmed bookings count toward capacity.
- Cancelled bookings do not count toward capacity.
- Session capacity cannot be reduced below active bookings.

## Form Validation

Validate user input on both the frontend and backend.

### Frontend Validation

- Validate required fields.
- Validate email addresses.
- Validate password length.
- Validate registration and profile forms.
- Validate administrator CRUD forms.
- Validate training session start and end times.
- Display clear validation error messages.
- Prevent invalid form submissions where possible.

### Backend Validation

- Validate required fields and data types.
- Validate email format and uniqueness.
- Validate password restrictions.
- Validate user roles.
- Validate foreign key references.
- Validate business rules before database operations.
- Return appropriate HTTP status codes and JSON error messages.

Backend validation must remain effective even when frontend validation is bypassed.

## Middleware and Error Handling

- Use reusable authentication and authorization middleware.
- Apply middleware consistently to protected routes.
- Record HTTP requests with timestamps, status codes and user information.
- Log external API failures and unhandled exceptions.
- Return consistent JSON error responses.
- Do not expose SQL queries, stack traces or internal file paths to clients.

## Security and Configuration

- Keep backend/config/config.php ignored by Git.
- config.example.php must contain placeholders or non-sensitive local defaults only.
- Never commit database passwords, JWT secrets or API keys.
- Never commit SSH private keys or HTTPS certificate private keys.
- Do not commit backend/vendor/ or runtime logs.
- Never store sensitive credentials or JWT tokens in log files.
- Include JWT tokens in protected frontend API requests.
- Treat frontend role checks as user interface restrictions, not backend security enforcement.
- Use separate demonstration passwords for the deployed application.
- Deliver online administrator test passwords privately when the repository is public.
- Keep private configuration files outside publicly accessible web directories.
- Maintain HTTPS for the hosted application.

## OpenAPI Documentation

- Document all business API endpoints.
- Document JWT Bearer authentication.
- Document role restrictions.
- Maintain accurate request and response schemas.
- Keep documentation consistent with backend behavior.
- Use a relative server URL so documentation works locally and online.

Local Swagger UI:

http://localhost:8000/docs

Online Swagger UI:

https://16.16.206.134/docs

OpenAPI JSON:

/openapi.json

## External API

OpenWeatherMap retrieves current weather information for Sarajevo.

- Use WeatherService for external API communication.
- Store API keys in private configuration.
- Use connection and request timeouts.
- Validate external API responses.
- Log failures.
- Return HTTP 503 when the external service is unavailable.
- Preserve external API functionality in local and hosted environments.

## Deployment Environment

The application is hosted on an AWS EC2 instance.

### Hosting Configuration

- AWS Region: Europe (Stockholm)
- Instance type: t3.small
- Ubuntu Server 26.04 LTS
- Apache 2.4
- PHP 8.5
- MariaDB 11.8
- Composer
- Let's Encrypt HTTPS certificate
- Certbot automatic certificate renewal

### Deployment URLs

- Frontend: https://16.16.206.134/app/
- Backend API: https://16.16.206.134/
- Swagger UI: https://16.16.206.134/docs
- OpenAPI JSON: https://16.16.206.134/openapi.json

### Deployment Rules

- Keep the frontend and backend compatible with local development and AWS deployment.
- Use dynamic API base URL configuration.
- Serve backend/public as the Apache API document root.
- Serve the frontend under /app/.
- Keep private backend configuration outside the public document root.
- Redirect HTTP traffic to HTTPS while allowing certificate validation requests.
- Enable CGIPassAuth to forward Authorization headers to PHP.
- Keep PCRE JIT disabled for Apache PHP to avoid the identified Ubuntu compatibility issue.
- Maintain automatic HTTPS certificate renewal.
- Reload Apache after certificate renewal.
- Do not expose database ports publicly.
- Restrict SSH access to authorized IP addresses.
- Do not change server configuration without reviewing and testing the changes.
- Preserve the deployed database when updating application files.
- Verify that the hosted application works independently of local servers.

## Testing Guidelines

- Check PHP syntax.
- Check JavaScript functionality in the browser.
- Test CRUD operations for all five entities.
- Test successful and unsuccessful authentication.
- Test authorization and booking ownership.
- Test profile updates.
- Test frontend and backend validation rules.
- Test the connected frontend.
- Test external API success and failure.
- Test Swagger documentation and JWT authentication.
- Verify Composer platform requirements.
- Verify hosted database connectivity.
- Verify online frontend and backend communication.
- Verify HTTPS configuration and certificate renewal.
- Test important functionality in the deployed environment.
- Remove temporary test records after testing.
- Review Git changes before committing.
- Document actual test results and identified issues.

## Milestone Status

- Milestone 1: Static frontend and initial ERD.
- Milestone 2: Database and DAO layer.
- Milestone 3: Service layer, REST API and OpenAPI.
- Milestone 4: JWT, authorization, middleware, logging and full frontend integration.
- Milestone 5: Frontend MVC, frontend and backend validation, and AWS deployment.

## Git Workflow

- Work on the appropriate milestone branch.
- Review code before committing.
- Do not commit private configuration, dependencies or logs.
- Do not commit private deployment credentials.
- Update README.md, AGENTS.md and docs/AI_LOG.md.
- Use descriptive commit messages.
- Push the milestone branch.
- Create a pull request into main.
- Request a review from the course instructor.
- Do not merge the pull request yourself.

## AI Assistance Guidelines

- Use AI assistance for implementation guidance, code suggestions,
  troubleshooting, testing and documentation.
- Review suggested code before implementation.
- Verify AI-generated changes through testing.
- Document AI assistance in docs/AI_LOG.md.
- Record incorrect suggestions and their corrections.
- Do not include sensitive credentials in AI prompts or documentation.
- Keep documentation consistent with the actual implementation.
- Do not claim that functionality was tested if testing was not performed.