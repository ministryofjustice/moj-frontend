# Running the Documentation Site Locally

This document explains how to run the documentation site locally for development and testing.

## Prerequisites

Ensure you have Node.js and npm installed on your system.

## Setup Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp app/env.example app.env.development
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

This will start both the Eleventy documentation site and the Express preview app.

## Accessing the Site

Once started, you can access:

- The documentation site at: http://localhost:3001/
- The preview/contribution app at: http://localhost:3001/

The development server runs with watchers for both packages and docs directories, allowing you to see changes in real-time as you make updates.
