@echo off
title MediFinder Backend Server - Spring Boot & MySQL
echo ==========================================================
echo        MediFinder Backend Server (Spring Boot + MySQL)
echo ==========================================================
echo.

set JAVA_HOME=C:\Program Files\Java\jdk-26.0.1
set PATH=%JAVA_HOME%\bin;%PATH%

if "%1"=="h2" (
    echo Starting with in-memory H2 profile (zero config mode)...
    java -Dspring.profiles.active=h2 -jar backend\target\medifinder-backend-1.0.0.jar
    goto end
)

echo Starting with MySQL default profile (Database: medifinder_db)...
echo Make sure MySQL server is running on localhost:3306
echo (Tip: To run with in-memory H2 database instead, run: run-backend.bat h2)
echo.
java -jar backend\target\medifinder-backend-1.0.0.jar

:end
pause
