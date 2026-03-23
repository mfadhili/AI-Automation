
## API Key

Lootx401eyq9b1DozFvvJKZ7

https://api.anymailfinder.com/v5.1/find-email/person

curl -X POST "https://api.anymailfinder.com/v5.1/find-email/person" \
-H "Authorization: YOUR_API_KEY" \
-H "Content-Type: application/json" \
-d '{
"domain": "microsoft.com",
"full_name": "John Doe"
}'

curl -X POST "https://api.anymailfinder.com/v5.1/find-email/person" \
-H "Authorization: YOUR_API_KEY" \
-H "Content-Type: application/json" \
-d '{
"domain": "microsoft.com",
"first_name": "John"
"last_name": "Doe"
}'


Request parameters
Send as JSON in the POST body:
Parameter	Example value	Description
domain
string - optional	"microsoft.com"	Preferred. The company's domain. If a company name is passed here, we'll attempt to find the domain.
company_name
string - optional	"Microsoft"	The company name. If a domain is passed here, we'll detect and treat it accordingly.
first_name
string - optional	"John"	First name of the person.
last_name
string - optional	"Doe"	Last name of the person.
full_name
string - optional	"John Doe"	Alternative to first+last name.
Notes:
At least one of full_name or both first_name and last_name must be provided.
At least one of domain or company_name must be provided.
If domain is available, it is preferred - it more reliably leads to accurate results.