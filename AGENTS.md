
# AI Agent Instructions - Ace Tennis Academy

## Project Overview

Ace Tennis Academy is a Tennis Academy Management System developed for the IT 2001 Web Programming course.

## Technology Stack

- Frontend: HTML, CSS and JavaScript
- Backend: PHP and FlightPHP
- Database: MySQL using PDO
- Authentication: JWT using firebase/php-jwt
- Documentation: swagger-php and OpenAPI
- External API: OpenWeatherMap

## Project Architecture

The backend follows a layered architecture:

Routes -> Services -> DAOs -> MySQL

- Routes handle HTTP requests and JSON responses.
- Services implement business logic and validation.
- DAOs handle database operations using prepared statements.
- Middleware handles authentication, authorization, logging, CORS and errors.
- External API requests are handled by WeatherService.
- Routes must not communicate directly with DAOs.

## Frontend Architecture

- frontend/index.html is the SPA entry point.
- frontend/js/app.js handles navigation.
- frontend/js/services/ contains REST API and authentication services.
- frontend/js/dashboard.js manages the dashboard.
- frontend/js/catalog.js manages coaches, courts and training sessions.
- frontend/js/bookings.js manages bookings.
- frontend/js/profile.js manages personal profiles.
- frontend/js/admin.js manages administrator CRUD operations.
- frontend/views/ contains HTML page templates.
- frontend/css/style.css contains application styles.

## Development Rules

1. Keep frontend and backend code separated.
2. Maintain readable and reusable code.
3. Use asynchronous HTTP requests for database-backed frontend functionality.
4. Do not use hardcoded demonstration data instead of real API responses.
5. Validate input on the backend.
6. Use PDO prepared statements.
7. Preserve responsive frontend design.
8. Keep documentation updated.
9. Document AI assistance in docs/AI_LOG.md.
10. Verify generated code before committing.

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

## Authentication Rules

- Hash passwords before database storage.
- Never expose password hashes in API responses.
- Verify JWT tokens before processing protected requests.
- Obtain the authenticated user ID from middleware.
- Do not trust user IDs or roles submitted by unauthenticated clients.
- Public registration must create student accounts only.
- Handle missing, invalid and expired JWT tokens with HTTP 401.
- Return HTTP 403 when access is forbidden.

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

## Business Rules

- User emails must be valid and unique.
- Coach profiles must belong to users with the coach role.
- Court prices must be positive.
- Training sessions must have valid dates and times.
- Courts and coaches cannot have overlapping sessions.
- Only students can be assigned bookings.
- Duplicate bookings are not allowed.
- Pending and confirmed bookings count toward capacity.
- Cancelled bookings do not count toward capacity.
- Session capacity cannot be reduced below active bookings.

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
- Never commit real credentials, JWT secrets or API keys.
- Do not commit backend/vendor/ or runtime logs.
- Never store sensitive credentials or JWT tokens in log files.
- Include JWT tokens in protected frontend API requests.
- Treat frontend role checks as user interface restrictions, not backend security enforcement.

## OpenAPI Documentation

- Document all business API endpoints.
- Document JWT Bearer authentication.
- Document role restrictions.
- Maintain accurate request and response schemas.
- Keep documentation consistent with backend behavior.

Swagger UI: /docs

OpenAPI JSON: /openapi.json

## External API

OpenWeatherMap retrieves current weather information.

- Use WeatherService for external API communication.
- Store API keys in private configuration.
- Use connection and request timeouts.
- Validate external API responses.
- Log failures.
- Return HTTP 503 when the external service is unavailable.

## Testing Guidelines

- Check PHP syntax.
- Test CRUD operations for all five entities.
- Test successful and unsuccessful authentication.
- Test authorization and booking ownership.
- Test profile updates.
- Test backend validation rules.
- Test the connected frontend.
- Test external API success and failure.
- Remove temporary test records.
- Review Git changes before committing.

## Milestone Status

- Milestone 1: Static frontend and initial ERD.
- Milestone 2: Database and DAO layer.
- Milestone 3: Service layer, REST API and OpenAPI.
- Milestone 4: JWT, authorization, middleware, logging and full frontend integration.

## Git Workflow

- Work on the appropriate milestone branch.
- Review code before committing.
- Do not commit private configuration, dependencies or logs.
- Update README.md, AGENTS.md and docs/AI_LOG.md.
- Push the milestone branch.
- Create a pull request into main.
- Request a review from the course instructor.
- Do not merge the pull request yourself.
