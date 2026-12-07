540

Tue Oct 12 2021 10:54:29 GMT+0100 (GMT+01:00)

 combine 2 columns search query mysql

Select
  Contacts.*,
  Contacts.ID as CID
from
  Contacts
  left join website_Data on Contacts.ID = website_Data.ContactID
where
  CONCAT(Contacts.FirstName, ' ', Contacts.LastName) LIKE '%Illusion Softwares%'
order by
  Contacts.` Created ` DESC

