3628

Tue Oct 12 2021 10:59:44 GMT+0100 (GMT+01:00)

 services.AddDbContext DataSource Sqlite

-- Using AspNet.3.1 EntityFrameworkCode w Sqlite database -- Add Context class public class DatabaseContext : DbContext {     protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)     {         optionsBuilder.UseSqlite("Filename=MyDatabase.db");     } }  -- Add to Startup ConfigureServices  	services.AddEntityFrameworkSqlite ().AddDbContext<DatabaseContext> ();

