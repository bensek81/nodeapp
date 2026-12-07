151

Tue Oct 12 2021 11:36:40 GMT+0000 (temps universel coordonné)

 C++ sqlite open file in other directory

int main() {
        sqlite3 * db; // Pointer to SQLite connection   const char* sqlFilename = "C:/Users/database.sqlite";//the path to your sqlite   int error = sqlite3_open(sqlFilename, &db); //opening conection   if(error){       //if error then display error and close conection       std::cout << "DB Open Error: " << sqlite3_errmsg(db) << std::endl;       sqlite3_close(db);       return 1;   }   else {       std::cout << "Opened Database Successfully!" << std::endl;   }   return 0; }

