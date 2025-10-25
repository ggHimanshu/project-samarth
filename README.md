# Project Samarth: Intelligent Q&A for Indian Agricultural & Climate Data

Project Samarth is an intelligent Q&A system for India's agricultural and climate data from data.gov.in, powered by the Gemini API. It allows users to ask complex questions and receive data-backed answers with verifiable sources, all presented in a clean, user-friendly chat interface.

## Features

- **Natural Language Queries**: Ask complex questions in plain English.
- **Data-Backed Answers**: Leverages Google Search grounding via the Gemini API to query live data from data.gov.in.
- **Verifiable Sources**: Every answer is accompanied by a list of source links, ensuring transparency and trust.
- **Markdown & Table Support**: Responses with structured data are automatically formatted into clean, readable tables.
- **Dark/Light Mode**: A sleek interface that respects user system preferences.
- **Responsive Design**: Fully functional on both desktop and mobile devices.

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **AI**: Google Gemini API (`gemini-2.5-pro` with Google Search grounding)
- **Deployment**: Vercel

---

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A code editor like [VS Code](https://code.visualstudio.com/)

### 1. Get a Gemini API Key

You need a Gemini API key to run this application.

1.  Visit [Google AI Studio](https://aistudio.google.com/).
2.  Sign in with your Google account.
3.  Click on **"Get API key"** in the top left menu.
4.  Click **"Create API key in new project"**.
5.  Copy the generated API key. Keep it safe and do not share it publicly.

### 2. Local Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Create an environment file:**
    Create a new file named `.env` in the root of your project directory. This file will store your secret API key.

3.  **Add your API key to the `.env` file:**
    Open the `.env` file and add the following line, replacing `YOUR_GEMINI_API_KEY` with the key you obtained from Google AI Studio.

    ```
    API_KEY=YOUR_GEMINI_API_KEY
    ```

4.  **Install dependencies and run the project:**
    This project is set up as a static site. You can use a simple local server like `serve` to run it.

    ```bash
    # Install serve globally if you don't have it
    npm install -g serve

    # Run the project from the root directory
    serve
    ```
    The application will now be running on a local port (e.g., `http://localhost:3000`).

---

## Deployment on Vercel

Deploying this application to Vercel is a straightforward process.

### Step 1: Push to a Git Repository

Make sure your project is pushed to a Git provider like GitHub, GitLab, or Bitbucket.

### Step 2: Create a New Vercel Project

1.  Log in to your [Vercel](https://vercel.com/) account.
2.  Click the **"Add New..."** button and select **"Project"**.
3.  Import the Git repository where you pushed your code.

### Step 3: Configure the Project

-   **Framework Preset**: Vercel will likely detect this as a simple static project and might not select a framework. This is okay.
-   **Build and Output Settings**: You can leave the build command and output directory empty, as this project doesn't have a build step. Vercel will serve the files from the root directory.

### Step 4: Add Environment Variables

This is the most important step for deployment.

1.  In the project configuration screen, navigate to the **"Environment Variables"** section.
2.  Add a new variable:
    -   **Name**: `API_KEY`
    -   **Value**: Paste your Gemini API key here.
3.  Ensure the variable is available for all environments (Production, Preview, Development).
4.  Click **"Add"**.

### Step 5: Deploy

1.  Click the **"Deploy"** button.
2.  Vercel will build and deploy your application. Once complete, you will be provided with a public URL to access your live Project Samarth application.
