# MySQL Integration & Verification Report

**Project**: GoHy Digitals (Full-Stack Website & Contact API)  
**Date**: 2026-11-28  
**Target Database**: `gohy_digitals` (MySQL 8.0.46)  

---

## 1. Environment & Architecture Inspection

- **Backend Configuration**:
  - Datasource URL updated in [`backend/src/main/resources/application.properties`](file:///c:/Users/avina/Desktop/FLM%20mini%20%26%20Major%20projects/major%20projects/GOHY/backend/src/main/resources/application.properties):
    ```properties
    spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/gohy_digitals?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC}
    spring.datasource.username=${DB_USERNAME:root}
    spring.datasource.password=${DB_PASSWORD:}
    spring.jpa.hibernate.ddl-auto=update
    spring.jpa.show-sql=true
    ```
  - **Zero Hardcoded Credentials**: Strictly utilizes `${DB_USERNAME}` and `${DB_PASSWORD}` placeholders.
- **Entity & Table Mapping**:
  - [`backend/src/main/java/com/gohy/entity/ContactEnquiry.java`](file:///c:/Users/avina/Desktop/FLM%20mini%20%26%20Major%20projects/major%20projects/GOHY/backend/src/main/java/com/gohy/entity/ContactEnquiry.java) maps directly to the table `contact_enquiries` with columns:
    - `id` (BIGINT, Primary Key, AUTO_INCREMENT)
    - `name` (VARCHAR(100), NOT NULL)
    - `phone` (VARCHAR(20), NOT NULL)
    - `message` (TEXT, NOT NULL)
    - `created_at` (DATETIME, NOT NULL, immutable)
- **GitHub Readiness**:
  - Created root [`.gitignore`](file:///c:/Users/avina/Desktop/FLM%20mini%20%26%20Major%20projects/major%20projects/GOHY/.gitignore) with standard exclusions for `node_modules`, `dist`, `target`, IDE files, and `.env` credentials.

---

## 2. Test Execution Results

1. **Backend Unit Tests**:
   - Command: `mvn test`
   - Results: **8/8 tests passed**, 0 failures, 0 errors, 0 skipped.
   - Tests execute in complete isolation using Mockito and MockMvc without modifying database state.
2. **Frontend Production Build**:
   - Command: `vite build`
   - Results: **Built cleanly in 1.50s**, 55 modules transformed, 0 warnings/errors.

---

## 3. Database Connection & Authentication Status

- **MySQL Service Status**: `MySQL80` service is **RUNNING** on `localhost:3306`.
- **Target Database**: `gohy_digitals`.
- **Current Observation**:
  - The `DB_PASSWORD` environment variable is currently not set in the active Windows User/System scope.
  - When testing with the previously provided credential `Avinash07@`, the server returns:
    `ERROR 1045 (28000): Access denied for user 'root'@'localhost' (using password: YES)`
  - This indicates that during the fresh MySQL 8.0.46 installation, a new root password was configured.

---

## 4. Next Step to Enable Live Database Persistence

To launch Spring Boot with live MySQL persistence, set the environment variable in your terminal session or Windows environment and start the application:

```powershell
# Set your new MySQL password for this session
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "YOUR_NEW_PASSWORD"

# Start the Spring Boot backend
cd backend
& "C:\Users\avina\Downloads\apache-maven-3.9.16-bin\apache-maven-3.9.16\bin\mvn.cmd" spring-boot:run
```

Upon launching:
1. Hibernate will automatically issue `CREATE TABLE IF NOT EXISTS contact_enquiries (...)` inside `gohy_digitals`.
2. Any enquiry submitted via the React contact form will be persisted with a generated auto-incrementing ID.
3. The React contact form will display the confirmed Reference ID.
