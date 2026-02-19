# Wanderlust Travel Listings

A full-stack travel listings platform where users can explore destinations, list their own properties, and leave reviews. Built with Node.js, Express, MongoDB, leaflet and Passport.js for authentication.

## Deployment Link
You can access the live project here:  
[Wanderlust Live](https://wanderlust-85he.onrender.com/listings)

## Features

- User authentication with email and password.
- Add, edit, and delete travel listings.
- Search destinations with a search bar.
- Users can leave reviews on listings.
- Flash messages for success and error notifications.
- Session management with MongoDB.
- Error handling and 404 pages.
- loaction show in the form of map.

-- 

## Technologies

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose (MongoDB connection handling)
- **Authentication:** Passport.js, Passport-Local
- **Templating:** EJS with ejs-mate
- **Session Store:** MongoDB Sessions with connect-mongodb-session
- **Frontend:** HTML, CSS, Bootstrap, FontAwesome
- **File/Media Storage:** Cloudinary (for image uploads)
- **Others:** connect-flash, method-override

---

## Installation

1. Clone the repository:

git clone https://github.com/Userunknown84/Wanderlust

2. Install dependencies:

npm install

3. Create a .env file in the root directory:

CLOUD_NAME=cloudname
CLOUD_API_KEY=cloudapikey
CLOUD_API_SECRET=cloudapisecret
MONGODB_URL= mongourl
SECRET=secretcode

4. Start the server:

nodemon app.js

The server will run on http://localhost:8080.


## Usage

-- Navigate to /listings to explore destinations.

-- Click "Wanderlust your home" to add a new listing.

-- Sign up or log in to access full features.

-- Use the search bar to find destinations quickly.

-- Log out using the "Log out" link in the navbar.


## License

Copyright (c) 2026 Aditya Sharma

 



