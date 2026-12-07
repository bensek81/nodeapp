==============================
 c# json from file to object  
==============================
// read file into a string and deserialize JSON to a type Movie movie1 = JsonConvert.DeserializeObject<Movie>(File.ReadAllText(@"c:\movie.json"));  // deserialize JSON directly from a file using (StreamReader file = File.OpenText(@"c:\movie.json")) {     JsonSerializer serializer = new JsonSerializer();     Movie movie2 = (Movie)serializer.Deserialize(file, typeof(Movie)); }
public class Movie {     public string Name { get; set; }     public int Year { get; set; } } // read file into a string and deserialize JSON to a type Movie movie1 = JsonConvert.DeserializeObject<Movie>(File.ReadAllText(@"c:\movie.json"));  // deserialize JSON directly from a file using (StreamReader file = File.OpenText(@"c:\movie.json")) {     JsonSerializer serializer = new JsonSerializer();     Movie movie2 = (Movie)serializer.Deserialize(file, typeof(Movie)); } string name = movie2.Name; int year = movie2.Year
  
==============================
589 at  Tue Oct 12 2021 13:27:03 GMT+0100 (GMT+01:00)
==============================
