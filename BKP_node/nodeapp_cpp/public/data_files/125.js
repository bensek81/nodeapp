125

Tue Oct 12 2021 11:36:37 GMT+0000 (temps universel coordonné)

 C++ create file mapping object

#include <Windows.h> #include <tchar.h>  int main() {   	/*     	This creates a file mapping object that can only READ the file         see: https://docs.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-createfilea     */    	HANDLE fileHandle = CreateFile(         _T("combatlog.txt"),         GENERIC_READ,         FILE_SHARE_READ,         NULL,         OPEN_EXISTING,         FILE_ATTRIBUTE_NORMAL,         NULL     ); }

