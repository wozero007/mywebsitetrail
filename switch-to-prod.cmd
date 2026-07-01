@echo off
echo WARNING: Switching Firebase configuration to Production (manjunathamr-in)...

(
echo {
echo   "projects": {
echo     "default": "manjunathamr-in"
echo   }
echo }
) > .firebaserc

(
echo {
echo   "apiKey": "AIzaSyChYX3fAEmTizoG1j5lBzDgj1zlmiBK794",
echo   "authDomain": "manjunathamr-in.firebaseapp.com",
echo   "projectId": "manjunathamr-in",
echo   "storageBucket": "manjunathamr-in.firebasestorage.app",
echo   "messagingSenderId": "659976744088",
echo   "appId": "1:659976744088:web:e6fff444f58fa47c7274ed",
echo   "measurementId": "G-RZC4ZMDPF6"
echo }
) > firebase-applet-config.json

echo Done! Be careful, local modifications or deployments will affect the live site.
pause
