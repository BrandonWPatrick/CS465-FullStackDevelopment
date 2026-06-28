CS 465 Portfolio Reflection
Architecture

For this project I used both Express with Handlebars and an Angular single-page application. The Express side was used for the customer-facing website, where pages are rendered on the server and loaded normally. The Angular side was used for the admin application, which lets administrators log in and manage trips without reloading the page. The SPA made the application feel faster because only the data that changed had to be updated.

The backend used MongoDB because it stores data as flexible JSON-like documents. This worked well for the trip information since new fields could be added without changing a strict table structure. It also integrated well with Mongoose, Express, and the REST API.

Functionality

JSON is different from JavaScript because it is only a format for storing and sending data. JavaScript is a programming language that can read and work with JSON data. In this project, the Express API returned trip data as JSON, Angular recieved the JSON, and displayed it to the user. When I edited a trip, Angular sent updated JSON back to the server where it was saved in MongoDB.

During development I refactored several parts of the application. I moved API requests into reusable Angular services instead of placing them directly inside components. I also reused components for displaying and editing trips instead of duplicating code. This made the project easier to update and maintain because changes only had to be made in one place.

Testing

I tested the application by making GET requests to retrieve trip data and PUT requests to update existing trips. I also tested the login endpoint to make sure valid users could receive a JWT token while invalid users could not. After security was added, testing became more important because protected endpoints required a valid token before allowing updates. This confirmed that only authenticated users could modify trip information.

Reflection

This course helped me understand how a complete full stack application is built from the frontend to the database. Before this class I had very little experience with Angular, Express, MongoDB, or REST APIs. I also learned how authentication works using JWT tokens to secure an application. These are skills that I can use in future software development projects and they make me a stronger candidate for web development jobs.
