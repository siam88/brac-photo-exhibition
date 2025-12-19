

@echo off
echo Starting photo exhibition server on Windows...

cd %~dp0
:: Install project dependencies
npm install

:: Install serve globally for production
npm install -g serve

npm run dev

pause
