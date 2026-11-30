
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
- Receive error messages when entering incomplete assignment information
- Prevent users from logging in with blank names
- Handle invalid saved assignment information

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

My App.js file controls most of the main functions of the website. The other components handle things like adding assignments, displaying assignments, flashcards, badges, and daily check-ins.

I used localStorage to save assignments, points, flashcards, and other information. This allows saved information to still be there even after refreshing the page.

I chose localStorage because it was a simpler way to save information without having to set up a separate database.

I used Docker to build my application, Nginx to serve it, and Render to get my website online.

## How to Run StudyLite

Make sure Git, Node.js, and npm are installed before running the application.

Clone the repository and run the following commands:

```
git clone https://github.com/Dsilvels/StudyLite-App.git
cd StudyLite-App/client
npm ci
npm start
```

Open http://localhost:3000

## How to Use StudyLite

1. Enter your name and press Enter.
2. Enter an assignment name and select a due date.
3. Click Add Task.
4. Complete assignments to earn 10 XP.
5. Use the edit or delete buttons to manage assignments.
6. Use the search bar and filters to find assignments.
7. Click Flashcards to create and study flashcards.
8. Check in daily to earn points and build your streak.

## Docker

Make sure Docker is installed and running.

To run my application using Docker, go to the main project folder and run:

```
docker build -t studylite .
docker run -d --name studylite-app -p 8080:80 studylite
```

Open http://localhost:8080

To stop the container:

```
docker stop studylite-app
```

To start the same container again:

```
docker start studylite-app
```

I used a multi-stage Dockerfile. Node.js builds my React application, and Nginx serves the finished website. This allows the final container to run without needing all of the development packages.

I also created a .dockerignore file to prevent unnecessary files from being included in my Docker build.

## Sprint 1

My main focus during Sprint 1 was getting the basic features of my website to work. I wanted users to be able to add assignments, complete them, delete them, and earn points.

I also worked on saving information, creating my Dockerfile, testing my Docker container, and getting my application deployed.

## Sprint 2

During Sprint 2, I focused more on testing and setting up my CI/CD pipeline. I used GitHub Actions to automatically run tests whenever changes were made to my code.

I also set up Render to automatically deploy my website after the checks pass.

I tested what would happen if one of my automated tests failed and learned how to fix the problem before merging my code.

## Sprint 3

During Sprint 3, I wanted to improve my website by adding features that would make it easier for students to use.

The three main features I added were:

- Editing assignments
- Searching for assignments
- Filtering assignments

I also added more automated tests, worked on fixing security issues within my packages, and improved how my website handles errors.

## Error Handling

After reviewing my code, I noticed there were a few things I could improve.

I added error messages so users know when they forget to enter an assignment name or select a due date.

I also made sure users cannot log in by entering only spaces.

Another issue was that invalid information saved in localStorage could cause my website to crash. I added checks to help prevent this from happening. If saved assignment information is invalid, the website starts with an empty assignment list instead of crashing.

I also changed how assignment and flashcard IDs are created to reduce the chances of two items having the same ID.

## Automated Testing

I created automated tests to make sure the main features of my website worked correctly.

| Test | Result |
|---|---|
| Logging in | Passed |
| Adding an assignment | Passed |
| Completing an assignment and earning 10 XP | Passed |
| Deleting an assignment | Passed |
| Editing an assignment | Passed |
| Searching for an assignment | Passed |
| Filtering assignments | Passed |
| Preventing blank assignments | Passed |
| Preventing blank usernames | Passed |
| Handling invalid saved assignment information | Passed |

To run the tests from the main project folder:

```
cd client
npm ci
npm test -- --watchAll=false
```

All 10 automated tests passed.

## CI/CD Pipeline

I used GitHub Actions to automatically test my application when I push code or create a pull request.

My workflow is located in:

```
.github/workflows/ci.yml
```

My pipeline works by:

1. Getting my code from GitHub.
2. Setting up Node.js.
3. Installing the packages.
4. Running the automated tests.
5. Building the Docker image.

After my changes pass the checks and are merged into my main branch, Render automatically deploys the updated website.

I also created a separate branch to see what would happen if one of my tests failed. I purposely added a test that would fail and received a red X on GitHub. After removing the test, I received a green check.

This helped me understand why testing code before merging it is important.

GitHub Actions:
https://github.com/Dsilvels/StudyLite-App/actions

## Deployment

Originally, I planned on using Google Cloud to deploy my website. I ran into an issue with Google Cloud requiring a prepayment, which prevented me from continuing.

I decided to use Render instead and was able to successfully deploy my website using Docker.

My Render settings are:

- Service type: Web Service
- Environment: Docker
- Branch: main
- Region: Oregon
- Dockerfile: ./Dockerfile
- Docker build context: .
- Automatic deployment: After CI Checks Pass

My current application does not require any custom environment variables or API keys.

I use the Render dashboard to check deployment statuses and view logs. The logs help me see whether my application started correctly or if something went wrong during deployment.

Website:
https://studylite-app.onrender.com

## Failure Handling and Rollback

If an automated test fails, I can go to GitHub Actions to see which part of my workflow failed.

I can then fix the problem on my branch, push the updated code, and wait for the checks to pass before merging it.

If a problem happens after deployment, I can revert the changes in GitHub to return to a previous working version of my code.

After the reverted changes pass the checks and are merged into main, Render can deploy the corrected version.

I tested the process of recovering from a failed automated test. I have not tested a full production rollback.

## Troubleshooting

### Packages are not installing

Make sure Node.js and npm are installed. Run npm ci inside the client folder.

### Docker is not building

I had an issue with my package-lock.json file while building my Docker image.

I fixed this by running the following command inside the client folder:

```
npx --yes npm@10.9.9 install --package-lock-only
```

After that, I rebuilt my Docker image from the main project folder.

### Docker container already exists

If a container with the same name already exists, stop and remove it before creating a new one.

```
docker stop studylite-app
docker rm studylite-app
```

### Automated tests are failing

Check the error messages in the terminal or GitHub Actions to see which test failed.

One issue I experienced was that my testing environment did not support crypto.randomUUID(). I changed how my IDs were generated and ran the tests again. All of my tests passed after fixing the issue.

### Website is not loading

Check the Render dashboard to make sure the deployment is live.

The free hosting service may take longer to load after being inactive.

I also experienced an issue accessing my website while connected to my university's Wi-Fi. I was able to access it using my phone on a different connection.

## GitHub

Throughout this project, I used different branches when adding features or making changes. I created commits and pull requests before merging my changes into my main branch.

Some of my branches included:

- feature/docker-setup
- feature/automated-tests
- feature/ci-cd
- feature/edit-tasks
- feature/search-tasks
- feature/filter-tasks
- feature/security-review
- feature/error-handling
- test/ci-failure
- docs/final-readme

This allowed me to work on different parts of my website without messing up the version that was already working.

Pull Requests:
https://github.com/Dsilvels/StudyLite-App/pulls?q=is%3Apr

## Project Management

I used Jira to organize my project into three sprints and keep track of my tasks.

I used Confluence to document my project overview, sprint retrospectives, testing, code review, and AI usage.

These tools helped me organize my work and keep track of what I completed and what still needed to be done.

## Security

When checking my packages for security issues, I originally had 55 reported vulnerabilities. After updating my packages, I was able to get that number down to 27. All three of the reported critical vulnerabilities were removed.

I did not force the remaining updates because I did not want to risk breaking my application.

I ran my tests again and rebuilt my Docker image to make sure everything still worked.

There are still reported vulnerabilities within my packages that will need to be addressed in the future.

## AI Usage

Throughout this project, I used ChatGPT and GitHub Copilot to help me learn and understand application development.

I used ChatGPT to help me with:

- Understanding code and unfamiliar terms
- Fixing Docker build errors
- Setting up GitHub Actions
- Creating automated tests
- Adding editing, searching, and filtering features
- Improving error handling
- Fixing issues with generating IDs
- Writing project documentation

I used GitHub Copilot toward the end of my project to review my code. It helped me identify security issues, problems with saving information, and areas where I could improve my testing.

After reviewing its suggestions, I worked on preventing blank inputs and handling invalid saved information. I also added three more automated tests.

I included comments in parts of my code where AI helped me.

Both tools helped me understand what I was working on and what I could improve in the future. I did not implement all of Copilot's suggestions, but I documented them for future improvements.

## Future Improvements

There are still a few things I would like to add to StudyLite in the future.

Right now, my website saves information directly in the browser. I would like to eventually add a database so students can access their assignments from different devices.

I would also like to add actual user accounts with passwords because right now users only enter their names, and information can be shared between users on the same browser.

Other improvements I would like to make include:

- Reminders for upcoming assignments
- Saving daily goal progress after refreshing the page
- Improving flashcard error handling
- Improving accessibility
- Fixing remaining package vulnerabilities
- Adding more automated tests

## Project Background

StudyLite builds on my previous StudyQuest application development work. I continued working on the application by adding new features, automated testing, Docker, deployment, and error handling.

The original MIT license is included in the repository.

## What I Learned

Throughout this project, I learned a lot about the process of developing and deploying an application. Before this project, there were a lot of things I did not fully understand, especially Docker and CI/CD.

One of my biggest challenges was fixing errors that occurred while trying to build and deploy my website. There were multiple times when something worked in my application but did not work when I tried to build it using Docker.

I also learned that just because a website works does not mean there are no problems with the code. Automated testing and code reviews helped me find problems that I did not originally notice.

Although I still have a lot to learn, this project helped me better understand how everything works together.
