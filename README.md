# Job Skills Matcher Client

Angular frontend for the exercise.

The application allows a user to register, log in, save their skills, and view job opportunities that match at least one of their saved skills.

## Related Repositories

- Backend API: https://github.com/Artachanidisjohn/job-skills-matcher-api

## Features

- User registration
- User login
- JWT authentication handling on the client
- Skills input and update form
- Job matches page
- Responsive layout for desktop and mobile

## Tech Stack

- Angular
- TypeScript
- HTML / SCSS
- Angular HttpClient
- Angular Router
- Docker
- Nginx

## Setup and Run Instructions

Make sure you have installed:

- Node.js version 22.21.1
- npm
- Angular CLI version 20.3.9

### Install dependencies

```bash
npm install
```

### Run locally

```bash
ng serve
```
The app will be available at: http://localhost:4200

## Run with Docker

The frontend can also be run with Docker. The Dockerfile builds the Angular app and serves it with Nginx.

### Build the image

```bash
docker build -t job-skills-matcher-client .
```

### Run the container

```bash
docker run -p 4200:80 job-skills-matcher-client
```

The app will be available at: http://localhost:4200

## Approach

I built the frontend as a separate Angular app.

It has separate pages for login, registration, skills, and job matches. The app uses Angular Router for navigation and Angular services to call the backend API.

After login, the JWT token is saved on the client and used for requests that need authentication.

## Why this stack

I chose Angular because it is the framework I am most familiar with, so I could focus more on the actual exercise instead of spending time on setup or learning Vue.js.

Angular also provides a good structure for separating pages, services, routing, and authentication logic.

Docker and Nginx were used so the frontend can be built and served in a production-like environment.



