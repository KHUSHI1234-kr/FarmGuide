@echo off
echo Starting Farmer Management System Development Environment...

echo.
echo Starting Flask Backend Server...
start "Backend Server" cmd /k "cd server && python app.py"

echo.
echo Starting React Frontend...
start "Frontend Server" cmd /k "cd client && npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Press any key to exit...
pause
