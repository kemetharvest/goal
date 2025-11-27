@echo off
echo Starting PHP Backend Server...
cd backend
php -S localhost:8000 -t public
pause

