
# AI Usage Log - Ace Tennis Academy

## Milestone 1

### AI Tool Used

ChatGPT was used as a development assistant during Milestone 1.

### How AI Was Used

AI assistance was used for:

- Planning the project structure
- Explaining SPA navigation
- Creating initial HTML page templates
- Suggesting CSS layouts and responsive styles
- Implementing basic JavaScript interactions
- Designing the initial ERD
- Drafting project documentation
- Troubleshooting frontend errors

### Example 1 - CSS Layout Issue

**Problem:**
During frontend development, the initial CSS layout did not produce the intended page alignment and spacing.

**AI suggestion:**
AI suggested CSS layout rules for the page structure.

**Issue:**
The suggested styling required adjustments to work correctly with the existing header, main content, and footer.

**Resolution:**
The CSS was reviewed and updated to improve the layout and page alignment.

### Example 2 - Trainings Page Loading Error

**Problem:**
The Trainings page displayed the message "Unable to load trainings."

**AI suggestion:**
AI suggested checking the HTML file location, filename, fetch path, and browser console.

**Issue:**
The Trainings page was not loading correctly in the SPA.

**Resolution:**
The project files and navigation were checked, and the loading issue was corrected.

### Verification

All generated code was reviewed, integrated into the project, and tested manually using Visual Studio Code and Live Server.

### Limitations

The current application uses static demonstration data. Authentication, database operations, and real bookings are not yet implemented.



## Milestone 2 - Database and DAO Layer

### AI Tools Used
ChatGPT was used to assist with database design, PHP DAO implementation, debugging, and testing.

### AI-Assisted Development
- Created a MySQL database with five related tables.
- Implemented BaseDao using PHP PDO.
- Created DAO classes for users, coaches, courts, training sessions, and bookings.
- Used prepared statements for database operations.
- Created PHP test scripts to verify CRUD functionality.
- Updated project documentation.

### AI Mistake 1 - Duplicate Coach User ID

**Problem:**
The AI-generated CRUD test attempted to create a coach using user_id = 2.

However, this user was already associated with an existing coach record.

MySQL returned:
SQLSTATE[23000]: Integrity constraint violation:
1062 Duplicate entry '2' for key 'user_id'

**Fix:**
Changed the test to use user_id = 1, which was not associated with an existing coach.

**Result:**
CoachDao successfully passed all CRUD tests.

**Lesson Learned:**
Test data must respect database constraints, including UNIQUE and FOREIGN KEY constraints.

### AI Mistake 2 - Incorrect Decimal Comparison

**Problem:**
The AI-generated CRUD test compared database values using strict string comparison.

MySQL returned hourly_price as "40.00", while PHP converted the expected value to "40".

The test incorrectly reported:
CourtDao UPDATE failed: hourly_price

**Fix:**
Updated the test to compare numeric values numerically while keeping strict string comparison for nonnumeric values.

**Result:**
CourtDao successfully passed all CRUD tests.

**Lesson Learned:**
Database values may use different formatting, so tests must account for data types.

### Final Testing Results
All five DAO classes passed Create, Read, Update, and Delete tests.

- UserDao: Passed
- CoachDao: Passed
- CourtDao: Passed
- TrainingSessionDao: Passed
- BookingDao: Passed

### AI Verification
All AI-generated code was reviewed and tested locally using PHP, XAMPP, and MySQL.

The final CRUD tests completed successfully.



## Milestone 3 – AI Assistance Log

Date: November 15, 2026

### AI Tool Used

ChatGPT

### Purpose of AI Assistance

AI was used to help understand the Milestone 3 requirements,
plan the implementation, develop the service layer, implement
REST API routes, generate OpenAPI documentation, integrate an
external weather API and troubleshoot implementation errors.

### Prompts and Tasks

1. Asked for step-by-step guidance to implement Milestone 3
   using the existing Ace Tennis Academy project.

2. Asked for help implementing services for users, coaches,
   courts, training sessions and bookings.

3. Asked for help implementing application-specific validation,
   including scheduling conflicts, duplicate bookings and
   training session capacity restrictions.

4. Asked for help creating FlightPHP CRUD endpoints and
   testing them using PowerShell and curl.

5. Asked for help documenting the API using swagger-php,
   OpenAPI schemas and Swagger UI.

6. Asked for help integrating OpenWeatherMap to provide
   current weather information for Sarajevo.

7. Asked for help troubleshooting the external API, including
   missing API key configuration and HTTP 401 responses.

8. Asked for help implementing friendly error responses,
   persistent error logging and final regression testing.

### AI Mistake 1 – Incorrect REST API Error Handling

Problem:

The initial implementation relied on a global FlightPHP error
handler to process exceptions thrown by the service layer.

During testing, requesting a user that did not exist returned
an empty response with HTTP 200 instead of HTTP 404.

How it was detected:

I tested the endpoint using curl and compared the actual HTTP
status code with the expected result.

Correction:

Explicit try-catch blocks were added to the route handlers,
using a shared handleApiError function to return consistent
JSON error responses.

Verification:

A request for a nonexistent user returned HTTP 404 with the
correct JSON error message. Existing users still returned
HTTP 200.

### AI Mistake 2 – Invalid JSON Caused by PHP Whitespace

Problem:

Some PHP files contained whitespace outside the PHP opening
and closing tags. This caused extra output in API responses
and resulted in truncated or invalid JSON.

How it was detected:

PowerShell could not correctly parse the API response using
ConvertFrom-Json. Inspection of the raw HTTP response showed
unexpected output before the JSON.

Correction:

Unnecessary whitespace outside PHP tags was removed from the
affected files. Closing PHP tags were removed from PHP-only
files where appropriate.

Verification:

The user endpoints returned complete JSON responses, and
PowerShell successfully parsed the returned user data.

### AI Mistake 3 – OpenAPI Documentation Classes Not Loaded

Problem:

The initial OpenAPI generation script attempted to scan the
documentation files without loading their classes.

swagger-php reported unknown classes and missing OpenAPI
information and path definitions.

How it was detected:

Running backend/test_openapi.php produced warnings and an
incomplete OpenAPI document.

Correction:

The documentation PHP files were explicitly loaded before
generating the OpenAPI document. A glob-based loop was later
used to load all documentation files automatically.

Verification:

The OpenAPI generator successfully produced documentation
containing 11 paths, 26 operations and 18 schemas.

Swagger UI displayed the documented endpoints correctly.

### AI Mistake 4 – Incorrect PowerShell Operation Counting

Problem:

The AI-generated PowerShell command for counting OpenAPI
operations used the Count property directly on a collection
of PowerShell properties.

This produced an op_Addition error instead of the total
number of operations.

How it was detected:

I ran the command and received a PowerShell runtime error.

Correction:

The properties were wrapped in an array using @(...) before
counting them.

Verification:

The corrected command returned 26 documented operations.
A separate schema count returned 18 schemas.

### External API Troubleshooting

The OpenWeatherMap integration initially failed because the
API key was missing from the private configuration file.

After the key was configured, OpenWeatherMap returned HTTP
401. The newly created key later became functional.

The weather endpoint was improved to return HTTP 503 with
a friendly message when the external API was unavailable.

Persistent logging was added to backend/logs/weather.log.

Testing included:

- A successful request using the real API key: HTTP 200.
- A request using an invalid test key: HTTP 503.
- Verification that the external API failure was logged.
- Restoring the real key and confirming HTTP 200 again.
- Confirming that GET /users continued to return HTTP 200
  while the weather API was unavailable.

### Student Verification

I implemented the changes in VS Code and tested the backend
using PHP CLI, PowerShell, curl and Swagger UI.

I verified that:

- All five entity services passed CRUD tests.
- All 25 entity CRUD endpoints were implemented and tested.
- Invalid inputs returned appropriate error responses.
- Court and coach scheduling conflicts were rejected.
- Duplicate bookings were rejected.
- Bookings were rejected when sessions were full.
- Session capacity could not be reduced below active bookings.
- Swagger UI displayed 26 documented operations and 18 schemas.
- The weather API returned live weather data.
- External API failures were handled and logged.
- Temporary CRUD test records were cleaned up.

### Final Outcome

Milestone 3 implements the service layer, REST API,
OpenAPI documentation and external API integration.

AI assistance was used for guidance, implementation support
and debugging. The implementation was reviewed and tested
throughout development.


---------

## Milestone 4 - Authentication, Authorization and Frontend Integration

Date: December 13, 2026

### AI Tool Used

ChatGPT

### Purpose of AI Assistance

AI was used to understand the Milestone 4 requirements,
implement authentication and authorization, create reusable
middleware, implement logging, connect the frontend to the
REST API and troubleshoot implementation errors.



### AI Mistake 1 - Malformed Authentication Error Response

Problem:

During the authentication middleware implementation,
a protected endpoint returned HTTP 401, but Postman
reported a malformed HTTP response.

The initial implementation did not account for whitespace
outside PHP opening tags in existing included files.

How it was detected:

I tested GET /courts without an authorization token.
Postman reported a parse error.

Using curl.exe and Format-Hex in PowerShell revealed two
unexpected bytes before the JSON response. The response
body was longer than the declared Content-Length.

Correction:

Unnecessary leading whitespace was removed from the
affected PHP files.

Verification:

The endpoint returned a complete JSON response with
HTTP 401 and the message "Authorization token required".

Postman successfully displayed the response.

### AI Mistake 2 - Insufficient Booking Authorization

Problem:

The initial approach protected booking routes using JWT
authentication, but authentication alone did not restrict
students to their own booking records.

How it was detected:

Reviewing the existing BookingRoutes.php showed that
authenticated requests could use the general booking CRUD
methods without ownership checks.

Correction:

Booking ownership checks were implemented.

Student booking creation now uses the authenticated user ID.
Students can view and cancel their own bookings, but cannot
confirm bookings or manage another student's records.

Administrators retain booking management access.

Verification:

A student accessing another user's booking received
HTTP 403.

A student attempting to confirm a booking received
HTTP 403.

Creating and cancelling personal bookings succeeded.

### AI Mistake 3 - Unavailable JavaScript Syntax Checker

Problem:

AI suggested using node --check to validate JavaScript files
without checking whether Node.js was installed locally.

How it was detected:

PowerShell returned a CommandNotFoundException because
the node command was unavailable.

Correction:

The JavaScript files were tested directly in the browser
instead of installing an unnecessary runtime dependency.

Verification:

The administrator interface loaded database records and
CRUD operations were tested through the browser.

### External API Testing

OpenWeatherMap was tested using the authenticated
weather endpoint.

A successful request returned HTTP 200 with current
weather data.

A temporary invalid city was used to simulate an external
API failure without changing the real API key.

The external API returned HTTP 404 and the application
returned HTTP 503 with a friendly error message.

The failure was recorded in the application error log.

The original city configuration was restored.

### Student Verification

I reviewed and implemented the suggested changes in
Visual Studio Code.

Testing was performed using PHP CLI, PowerShell, curl,
Postman, Swagger UI, phpMyAdmin and the browser.

Verified functionality:

- Student registration and login.
- Administrator login.
- Invalid password rejection.
- Missing and invalid JWT token rejection.
- Role-based access restrictions.
- Booking ownership restrictions.
- Personal booking creation and cancellation.
- Profile loading and updating.
- Request logging and error logging.
- Successful and failed weather API requests.
- Dynamic frontend pages and dashboard.
- Administrator CRUD operations for all five entities.
- JWT authorization in Swagger UI.
- PHP syntax validation for OpenAPI documentation.

Temporary administrator CRUD test records were removed.

### Final Outcome

Milestone 4 implements JWT authentication, role-based
authorization, middleware, logging and frontend integration.

AI assistance was used for implementation guidance,
troubleshooting and documentation.

The implementation was reviewed and tested locally
throughout development.



------------

## Milestone 5 - Frontend MVC, Validation and Deployment

### AI Tool Used

ChatGPT was used as a development assistant during Milestone 5.

### How AI Was Used

AI assistance was used for:

- Reviewing the Milestone 5 requirements.
- Planning the frontend MVC architecture.
- Separating frontend controllers, services and views.
- Moving authentication logic into an authentication controller.
- Improving frontend and backend form validation.
- Reviewing existing business validation rules.
- Testing registration and profile validation.
- Researching deployment and hosting options.
- Configuring an AWS EC2 instance.
- Installing the required server software.
- Configuring the hosted database.
- Configuring Apache and HTTPS.
- Troubleshooting deployment and authentication issues.
- Testing the deployed application.
- Updating project documentation.

### Frontend MVC Implementation

The frontend was reorganized into controllers, services and views.

The existing administrator, bookings and profile JavaScript
files were moved into the controllers directory.

A dedicated authentication controller was created to handle
login and registration forms.

The main app.js file was updated to focus on SPA navigation
and page loading.

The frontend services remain responsible for communication
with the backend REST API.

The REST client was updated to automatically select the
appropriate API URL for local and hosted environments.

### Frontend and Backend Validation

Frontend validation was improved for:

- Registration forms.
- Profile forms.
- Administrator CRUD forms.
- Required fields.
- Training session start and end times.

Backend validation was improved for:

- Empty or whitespace-only user names.
- Invalid email addresses.
- Password length and data type restrictions.
- Passwords containing null characters.
- Invalid user information.
- Empty or whitespace-only coach specialization.
- Invalid coach information.

Existing backend business validation was preserved.

Validation was implemented on both sides of the application
to improve usability and maintain database integrity.

### AI Mistake 1 - Incorrect JavaScript Script Order

Problem:

The authentication controller was initially loaded after
app.js in index.html.

The application attempted to access AuthController before
the controller was available.

How it was detected:

The frontend did not work correctly, and the browser
reported an undefined AuthController error.

Correction:

The authentication controller script was moved before
app.js in index.html.

Verification:

The frontend loaded successfully, and login functionality
was verified.

Lesson Learned:

JavaScript dependencies must be loaded before the scripts
that use them.

### AI Mistake 2 - Incorrect PHP Server Command

Problem:

The initial backend startup command referenced
backend/server.php.

However, this file did not exist in the current project
structure.

How it was detected:

API requests returned a PHP fatal error instead of the
expected JSON response.

The file path was checked using PowerShell.

Correction:

The backend was started with backend/public/index.php
as the router file and backend/public as the document root.

Verification:

Protected endpoints returned the expected HTTP 401 response
when an authorization token was missing.

Registration validation requests returned the expected
HTTP 400 responses.

Lesson Learned:

Server commands must be verified against the current
project structure.

### AI Mistake 3 - Unexpected Frontend Reload

Problem:

During local frontend testing, the login page unexpectedly
reloaded while authentication requests were being processed.

How it was detected:

Browser developer tools showed login and preflight requests
followed by a page reload.

The behavior appeared to be related to the Live Server
development environment.

Correction:

The frontend was served using the PHP development server
instead of Live Server.

The frontend was served on localhost:5500 and the backend
was served on localhost:8000.

Verification:

Administrator login succeeded and the dashboard displayed
database records and live weather information.

Lesson Learned:

Development server behavior can interfere with frontend
authentication and asynchronous requests.

### Hosting Platform Selection

Several hosting options were considered for the deployment.

Alwaysdata requested credit card verification.

Azure for Students could not validate the account during
registration.

AWS was selected because the available Free plan provided
an environment suitable for hosting the frontend, backend
and database.

### AWS Deployment

The application was deployed to an AWS EC2 instance in
the Europe Stockholm region.

Deployment environment:

- Ubuntu Server 26.04 LTS.
- EC2 t3.small instance.
- Apache 2.4.66.
- PHP 8.5.4.
- MariaDB 11.8.6.
- Composer 2.9.5.
- FlightPHP 3.19.5.
- Firebase PHP JWT 7.3.0.
- Swagger PHP 7.6.0.
- Let's Encrypt HTTPS certificate.
- Certbot 5.12.1.

AI provided step-by-step instructions for:

- Creating the EC2 instance.
- Configuring storage and network settings.
- Restricting SSH access.
- Connecting to the server using SSH.
- Verifying the SSH host fingerprint.
- Installing Apache, PHP, MariaDB and Composer.
- Transferring committed project files using Git archive and SCP.
- Installing backend dependencies.
- Importing the SQL database.
- Creating a dedicated database user.
- Generating separate deployment credentials.
- Configuring the OpenWeatherMap API key.
- Creating the private backend configuration file.
- Configuring Apache for frontend and backend hosting.
- Configuring HTTPS and HTTP redirection.
- Configuring automatic certificate renewal.

The database was hosted directly on the EC2 instance.

The frontend and API are served through Apache using the
same public server address.

### Deployment Security

The deployment configuration includes:

- SSH key-based authentication.
- Restricted SSH access.
- Encrypted EC2 storage.
- A dedicated database user with limited permissions.
- Separate JWT secrets and passwords for the deployed environment.
- Private backend configuration.
- HTTPS encryption.
- Automatic HTTPS certificate renewal.
- Database access restricted to the server.
- Password hashes excluded from API responses.

Private database credentials, API keys, JWT secrets and SSH
private keys were not transferred through the Git repository.

Separate passwords were generated for the five hosted
demonstration accounts.

### Deployment Issue 1 - FlightPHP Routing Error

Problem:

After configuring Apache, the frontend and basic API
endpoint loaded successfully.

However, the Swagger documentation returned HTTP 500.

How it was detected:

The application error log showed an ErrorException in
FlightPHP Route.php at line 142.

The affected line used preg_replace_callback to process
regular expressions during routing.

Further investigation identified a compatibility issue
between Apache security restrictions and PHP PCRE JIT
optimization on Ubuntu 26.04.

Correction:

PCRE JIT was disabled for the Apache PHP environment
using a separate PHP configuration file.

Apache was restarted.

The FlightPHP library and application routing code were
not modified.

Verification:

Swagger documentation loaded successfully through HTTPS.

The backend API routes became available.

Lesson Learned:

A deployment environment can introduce compatibility
issues that are not present during local development.

Server logs are important for identifying these problems.

### Deployment Issue 2 - Missing Authorization Header

Problem:

Online administrator login returned HTTP 200.

However, protected API requests returned HTTP 401,
causing the frontend to return to the login page.

How it was detected:

Browser developer tools showed successful login followed
by unauthorized requests to the following endpoints:

- /users
- /coaches
- /courts
- /training-sessions
- /bookings
- /weather

A curl request containing an intentionally invalid Bearer
token returned "Authorization token required".

This showed that the backend was not receiving the
Authorization header correctly.

Correction:

CGIPassAuth On was added to the Apache configuration
for the backend public directory.

Apache was restarted.

No changes to the JWT authentication middleware were
required.

Verification:

Administrator login succeeded.

The dashboard loaded successfully.

Protected API requests returned HTTP 200.

The online application displayed database information
and requested current weather data successfully.

Lesson Learned:

Web server configuration must preserve HTTP headers
required by application authentication.

Authentication should be tested again after deployment.

### HTTPS Configuration and Testing

A Let's Encrypt HTTPS certificate was issued for the
public IPv4 address of the EC2 instance.

Certbot was configured for automatic certificate renewal.

A deployment hook was added to reload Apache after
successful certificate renewal.

The certificate was checked against the server IP address.

The certificate renewal process was tested using:

certbot renew --dry-run

The simulated renewal completed successfully.

### Local Testing

Testing was performed using PHP CLI, PowerShell, curl,
browser developer tools and the local application.

The following tests were verified:

- PHP syntax validation.
- Registration with an empty user name.
- Registration with an invalid email address.
- Registration with a short password.
- Registration with an invalid name data type.
- Registration with an excessively long password.
- Profile update with a whitespace-only user name.
- Forbidden profile role modification.
- Court creation with a negative hourly price.
- Administrator user creation with an excessively long password.
- Coach update with a whitespace-only specialization.
- Administrator login.
- Missing authorization token rejection.
- Dashboard loading.
- External Weather API functionality.
- Swagger documentation loading.

Invalid requests returned appropriate HTTP 400, 401
or 403 responses.

### Online Deployment Testing

The following deployment checks were completed:

- Successful SSH connection.
- Successful installation of required server software.
- Apache service availability.
- MariaDB service availability.
- Successful Composer dependency installation.
- Successful Composer platform requirements check.
- Successful database import.
- Verification of all five database tables.
- Successful backend database connection.
- Verification of five demonstration users.
- Successful HTTPS certificate issuance.
- Successful HTTPS certificate IP validation.
- Successful HTTPS renewal simulation.
- Successful online frontend loading.
- Successful backend welcome endpoint.
- Successful online Swagger documentation.
- Successful online administrator login.
- Successful protected dashboard API requests.
- Successful online OpenWeatherMap API requests.
- Manual navigation through the deployed frontend.

### Student Verification

I reviewed and implemented the suggested changes in
Visual Studio Code.

I executed the deployment commands using PowerShell
and an SSH connection to the AWS EC2 server.

I reviewed server responses and error logs during
deployment and troubleshooting.

Both local and online functionality were checked during
development.

The AI suggestions were reviewed and tested before using
them in the project.

### Final Outcome

Milestone 5 implements:

- Frontend MVC architecture.
- Dedicated frontend controllers, services and views.
- Frontend and backend form validation.
- AWS EC2 deployment.
- Hosted MariaDB database.
- Apache web server configuration.
- HTTPS and automatic certificate renewal.
- Online JWT authentication.
- Online Swagger documentation.
- Online external Weather API integration.
- Updated project documentation.

The Ace Tennis Academy application is available online at:

https://16.16.206.134/app/

The backend REST API is available at:

https://16.16.206.134/

The online Swagger documentation is available at:

https://16.16.206.134/docs

AI assistance was used for implementation guidance,
troubleshooting and documentation throughout Milestone 5.