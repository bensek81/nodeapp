193

Tue Oct 12 2021 11:36:44 GMT+0000 (temps universel coordonné)

 Define and show the implementation of the functions of an arrayList.

// Assign to list variable directly with STREAM FILTER METHID ArrayList<String> filteredColors = (ArrayList<String>) colors.stream().filter(x -> x.contains("o")).collect(Collectors.toList());  // Clone and remove unwanted(TRADITIONAL FILTERING) filteredColors = (ArrayList<String>) colors.clone(); filteredColors.removeIf(x -> !x.contains("o"));  // Find specific element colors.stream().filter(x -> x.contains("ora")).findFirst().get();
ArrayList < String > alist = new ArrayList < String > ();

