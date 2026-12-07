4363

Tue Oct 12 2021 11:00:59 GMT+0100 (GMT+01:00)

 sqlalchemy filter or

from
  sqlalchemy import or_ filter(or_(User.name = = 'ed', User.name = = 'wendy')) patients = Patient.query.filter(Patient.mother.has(phenoscore = 10))

