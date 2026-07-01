@echo off
echo Switching Firebase configuration to Development/Sandbox (gen-lang-client-0786429879)...

(
echo {
echo   "projects": {
echo     "default": "gen-lang-client-0786429879"
echo   }
echo }
) > .firebaserc

(
echo {
echo   "apiKey": "AIzaSyAmWlNa0Y2HxK-vtiD2hIVsYrLEyqsZdOc",
echo   "authDomain": "gen-lang-client-0786429879.firebaseapp.com",
echo   "projectId": "gen-lang-client-0786429879",
echo   "storageBucket": "gen-lang-client-0786429879.firebasestorage.app",
echo   "messagingSenderId": "185904147915",
echo   "appId": "1:185904147915:web:bfd6b3f723b48df23b9a4e",
echo   "measurementId": "G-RZC4ZMDPF6"
echo }
) > firebase-applet-config.json

echo Done! Run "npm run dev" to test locally with the development database.
pause
