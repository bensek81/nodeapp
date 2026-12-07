4094

Tue Oct 12 2021 11:00:32 GMT+0100 (GMT+01:00)

 sql request with jpa hiberna

Query q = em.createNativeQuery("SELECT a.firstname, a.lastname FROM Author a");
List < Object [ ] > authors = q.getResultList();
for (Object [ ] a: authors) { System.out.println("Author " + a [ 0 ] + " " + a [ 1 ]);
}

