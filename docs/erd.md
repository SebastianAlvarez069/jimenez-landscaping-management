\# Jimenez Landscaping — Initial Domain Model



\## Customer



Represents the company or organization that Jimenez Landscaping works with.



A customer can manage or own multiple properties.



Examples:

\- Property management company

\- Commercial business

\- Organization with multiple locations



Relationships:

\- One Customer has many Properties





\## Property



Represents one physical location serviced by Jimenez Landscaping.



A property belongs to exactly one Customer.



Relationships:

\- One Property belongs to one Customer

\- One Property has many Contacts

\- One Property has many Maintenance Contracts

\- One Property has many Proposals

\- One Property has many Invoices





\## Contact



Represents a person associated with a property.



A property may have multiple contacts, but normally one contact is the primary person who receives invoices and documents.



Relationships:

\- One Contact belongs to one Property

\- One Property has many Contacts



\## Maintenance Contract



Represents the maintenance agreement for a property.



Contracts are month-to-month.



A property may have multiple historical contracts, but normally only one active maintenance contract at a time.



Relationships:

\- One Maintenance Contract belongs to one Property

\- One Property may have many Maintenance Contracts over time





\## Proposal



Represents proposed extra work or an estimate for a property.



A proposal may contain one overall description and total or may contain multiple individual items.



Proposals may be revised and can eventually be converted into an invoice after approval.



Relationships:

\- One Proposal belongs to one Property

\- One Proposal has many Proposal Items

\- One Proposal may result in one or more Invoices





\## Proposal Item



Represents an individual piece of work listed on a proposal.



Relationships:

\- One Proposal Item belongs to one Proposal



\## Invoice



Represents an invoice sent for one specific property.



Invoices have globally unique sequential invoice numbers.



Invoices may represent:

\- monthly maintenance

\- approved extra work



Each invoice belongs to exactly one property.



Relationships:

\- One Invoice belongs to one Property

\- One Invoice has many Invoice Items

\- An Invoice may optionally originate from a Proposal





\## Invoice Item



Represents an individual charge contained in an invoice.



Relationships:

\- One Invoice Item belongs to one Invoice





\# Initial Fields



\## Customer



\- id

\- name

\- notes

\- is\_active

\- created\_at

\- updated\_at





\## Property



\- id

\- customer\_id

\- name

\- street\_address

\- city

\- state

\- zip\_code

\- notes

\- is\_active

\- created\_at

\- updated\_at





\## Contact



\- id

\- property\_id

\- name

\- email

\- phone

\- role

\- is\_primary

\- is\_active

\- created\_at

\- updated\_at





\## Maintenance Contract



\- id

\- property\_id

\- effective\_date

\- monthly\_amount

\- is\_active

\- created\_at

\- updated\_at





\## Proposal



\- id

\- property\_id

\- proposal\_date

\- subject

\- description

\- total\_amount

\- status

\- approved\_at

\- created\_at

\- updated\_at





\## Proposal Item



\- id

\- proposal\_id

\- description

\- amount

\- sort\_order





\## Invoice



\- id

\- invoice\_number

\- property\_id

\- proposal\_id

\- invoice\_type

\- issue\_date

\- due\_date

\- billing\_month

\- total\_amount

\- status

\- sent\_at

\- paid\_at

\- created\_at

\- updated\_at





\## Invoice Item



\- id

\- invoice\_id

\- description

\- amount

\- sort\_order





\## User



\- id

\- email

\- password\_hash

\- is\_active

\- created\_at

\- updated\_at



\# Important Business Rules



1\. A Customer may have many Properties.



2\. A Property belongs to exactly one Customer.



3\. A Property may have many Contacts.



4\. A Property should normally have only one active primary contact.



5\. Historical Customers, Properties, Contacts, Contracts, Proposals, and Invoices should be retained rather than permanently deleted.



6\. A Property may have many historical Maintenance Contracts, but normally only one active Maintenance Contract.



7\. Every Invoice belongs to exactly one Property.



8\. Invoice numbers must be globally unique.



9\. A Proposal does not require a visible proposal number.



10\. A Proposal may optionally result in one or more Invoices.



11\. An Invoice does not need to originate from a Proposal.



12\. Monthly maintenance invoices must not be generated twice for the same Property and billing month.



13\. Proposal Items may have individual prices, but individual prices are optional.



14\. An Invoice may be marked paid, and the system should record when it was marked paid.



15\. Overdue status is calculated from the due date rather than permanently stored.



