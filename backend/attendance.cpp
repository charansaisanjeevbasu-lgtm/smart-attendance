#include <iostream>
#include <sqlite3.h>

int main() {
    sqlite3* database = nullptr;
    if (sqlite3_open("attendance.db", &database) != SQLITE_OK) {
        std::cerr << "Could not open attendance database\n";
        sqlite3_close(database);
        return 1;
    }

    const char* create_table =
        "CREATE TABLE IF NOT EXISTS attendance("
        "id INTEGER PRIMARY KEY AUTOINCREMENT,"
        "person_name TEXT NOT NULL,"
        "status TEXT NOT NULL,"
        "recorded_at TEXT NOT NULL)";

    char* error = nullptr;
    if (sqlite3_exec(database, create_table, nullptr, nullptr, &error) != SQLITE_OK) {
        std::cerr << "Could not initialize attendance table: "
                  << (error ? error : "unknown error") << '\n';
        sqlite3_free(error);
        sqlite3_close(database);
        return 1;
    }

    std::cout << "Attendance database initialized successfully.\n";
    sqlite3_close(database);
    return 0;
}
