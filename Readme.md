API Base URL
http://localhost:3000/api

USER API ENDPOINTS
 Create User
POST :/api/users

Body
{
  "name": "Mallesh",
  "email": "mallesh@gmail.com"
}

Get User By ID
GET
/api/users/:id


Example:

/api/users/1

MEETING API ENDPOINTS
Create Meeting
POST
/api/meetings

Body
{
  "title": "Team Sync",
  "startTime": "10:00 AM",
  "endTime": "11:00 AM"
}

 Get All Meetings
GET
/api/meetings

 Get Meeting By ID
GET
/api/meetings/:id


Example:

/api/meetings/1

 Update Meeting
PUT
/api/meetings/:id

Body
{
  "title": "Updated Meeting",
  "startTime": "11:00 AM",
  "endTime": "12:00 PM"
}

 Delete Meeting
DELETE
/api/meetings/:id


Example:

/api/meetings/1



Enter URL:

http://localhost:3000/api/meetings


