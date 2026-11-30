# StudyLite

## About StudyLite

StudyLite is a website I created to help college students stay organized and motivated. As a college student, I know how overwhelming it can get trying to keep up with multiple assignments, due dates, and studying. My goal was to create a website where students could keep track of their schoolwork while also being rewarded for completing it.

## Links

Website: https://studylite-app.onrender.com

GitHub: https://github.com/Dsilvels/StudyLite-App

## Features

- Log in using your name
- Add, edit, and delete assignments
- Add due dates
- Earn 10 XP for completing an assignment
- Search for assignments
- Filter completed and incomplete assignments
- Create and study flashcards
- Earn badges
- Keep track of daily goals and streaks
- Save assignments and points

## Tools Used

- React
- JavaScript
- HTML and CSS
- LocalStorage
- Node.js
- npm
- Docker
- Nginx
- GitHub
- GitHub Actions
- Render
- Jira
- Confluence

## How StudyLite Works

I used React to build my website. I separated my code into different components based on what each part of the website does.

I used localStorage to save assignments, points, flashcards, and other information. This allows the information to still be there even after refreshing the page.

I used Docker to build my application, Nginx to serve it, and Render to get my website online.

## How to Run StudyLite

Clone the repository and run the following commands:

```
git clone https://github.com/Dsilvels/StudyLite-App.git
cd StudyLite-App/client
npm ci
npm start
```

Open http://localhost:3000

## Docker

To run my application using Docker, go to the main project folder and run:

```
docker build -t studylite .
docker run -d --name studylite-app -p 8080:80 studylite
```

Open http://localhost:8080

## Sprint 1

My main focus during Sprint 1 was getting the basic features of my website to work. I wanted users to be able to add assignments, complete them, delete them, and earn points. I also worked on saving information and getting my application deployed.

## Sprint 2

During Sprint 2, I focused more on testing and setting up my CI/CD pipeline. I used GitHub Actions to automatically run tests whenever changes were made to my code.

I also set up Render to automatically deploy my website after the checks pass.

## Sprint 3

During Sprint 3, I wanted to improve my website by adding features that would make it easier for students to use.

The three main features I added were:

- Editing assignments
- Searching for assignments
- Filtering assignments

I also added more automated tests and worked on fixing security issues within my packages.

## Automated Testing

I created automated tests to make sure the main features of my website worked correctly.

| Test | Result |
|---|---|
| Logging in | Passed |
| Adding an assignment | Passed |
| Completing an assignment | Passed |
| Deleting an assignment | Passed |
| Editing an assignment | Passed |
| Searching for an assignment | Passed |
| Filtering assignments | Passed |

To run the tests:

```
cd client
npm test -- --watchAll=false
```

All seven tests passed.

## CI/CD Pipeline

I used GitHub Actions to automatically test my application when I push code or create a pull request. It installs the packages, runs my tests, and builds my Docker image.

I also created a separate branch to see what would happen if one of my tests failed. I purposely added a test that would fail and received a red X on GitHub. After removing the test, I received a green check.

This helped me understand why testing code before merging it is important.

## Deployment

Originally, I planned on using Google Cloud to deploy my website. I ran into an issue with Google Cloud requiring a prepayment, which prevented me from continuing.

I decided to use Render instead and was able to successfully deploy my website using Docker. I also set up automatic deployment so I would not have to manually deploy my website every time I made a change.

## GitHub

Throughout this project, I used different branches when adding features or making changes. I created commits and pull requests before merging my changes into my main branch.

This allowed me to work on different parts of my website without messing up the version that was already working.

## Security

When checking my packages for security issues, I originally had 55 reported vulnerabilities. After updating my packages, I was able to get that number down to 27. All three of the reported critical vulnerabilities were removed.

I did not force the remaining updates because I did not want to risk breaking my application. I ran my tests again and rebuilt my Docker image to make sure everything still worked.

## AI Usage

Throughout this project, I used ChatGPT and GitHub Copilot to help me learn and understand application development.

I used ChatGPT to help me understand code, fix errors, create automated tests, add new features, and set up Docker and GitHub Actions.

I used GitHub Copilot toward the end of my project to review my code. It helped me identify security issues, problems with saving information, and areas where I could improve my testing.

Both tools helped me understand what I was working on and what I could improve in the future. I did not implement all of Copilot's suggestions, but I documented them for future improvements.

## Future Improvements

There are still a few things I would like to add to StudyLite in the future.

Right now, my website saves information directly in the browser. I would like to eventually add a database so students can access their assignments from different devices.

I would also like to add actual user accounts with passwords because right now users only enter their names, and information can be shared between users on the same browser.

Another feature I would like to add is reminders for upcoming assignments.


## What I Learned

Throughout this project, I learned a lot about the process of developing and deploying an application. Before this project, there were a lot of things I did not fully understand, especially Docker and CI/CD.

One of my biggest challenges was fixing errors that occurred while trying to build and deploy my website. There were multiple times when something worked in my application but did not work when I tried to build it using Docker.

Although I still have a lot to learn, this project helped me better understand how everything works together.

