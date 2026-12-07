1183

Tue Oct 12 2021 10:55:34 GMT+0100 (GMT+01:00)

 how asp.net core works with sql server

public void ConfigureServices(IServiceCollection services) { services.AddRazorPages();
services.AddDbContext < RazorPagesMovieContext > (
  options = > options.UseSqlServer(
    Configuration.GetConnectionString("RazorPagesMovieContext")
  )
);
}

