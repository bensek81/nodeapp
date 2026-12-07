1664

Tue Oct 12 2021 10:56:25 GMT+0100 (GMT+01:00)

 install mysql powershell

# Open Powershell as administrator # First install Choclatey
Set
  - ExecutionPolicy Bypass - Scope Process - Force;
[ System.Net.ServicePointManager ]:: SecurityProtocol = [ System.Net.ServicePointManager ]:: SecurityProtocol - bor 3072;
iex (
  (New - Object System.Net.WebClient).DownloadString('https://chocolatey.org/install.ps1')
) # Check if choco installed choco - ? # Install mysql choco install mysql first install chocolatey open Powershell as administrator C: \ \ User \ hey > choco install mysql

