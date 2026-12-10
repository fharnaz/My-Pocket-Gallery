
# Pocket Gallery

Pocket Gallery is a mobile art gallery application built with React Native and Expo. It allows users to explore artworks from the Cleveland Museum of Art Open Access collection and save their favourite artworks.

## Features

- Search artworks by title or artist.
- Browse artwork images and information.
- Load more search results.
- Save favourite artworks.
- Remove artworks from favourites with confirmation.
- Store favourites locally using SQLite and Drizzle ORM.
- Display saved artworks after restarting the app.
- Simple cream-coloured interface.
- Support for mobile and web.

## Technologies

- React Native
- Expo SDK 58
- TypeScript
- Expo Router
- Cleveland Museum of Art Open Access API
- Expo SQLite
- Drizzle ORM

## Installation

Clone the repository:

```bash
git clone https://github.com/fharnaz/My-Pocket-Gallery.git
```

Open the project folder:

```bash
cd My-Pocket-Gallery
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npx expo start
```

Press `w` to open the web version, or scan the QR code using Expo Go to open the mobile version.

## How to Use

1. Open the Home screen.
2. Search for an artwork by entering its title or artist.
3. Browse the available artworks.
4. Save an artwork using the save button.
5. Open the Saved screen to view your favourite artworks.
6. Remove an artwork when it is no longer needed.

## Data Storage

Pocket Gallery uses SQLite and Drizzle ORM to store favourite artworks locally on the device. Saved artworks remain available after closing and reopening the application.

## API

This application uses the Cleveland Museum of Art Open Access API.

https://openaccess-api.clevelandart.org/

No API key is required.

## Project Structure

```text
src/
  app/          Application screens and navigation
  api/          API communication
  db/           SQLite database and favourites
design/         Design sketches and user research
```

## Repository

GitHub: https://github.com/fharnaz/My-Pocket-Gallery

## Author

Farhana Faruk
Bachelor of Engineering in Information Technology (IoT)
Savonia University of Applied Sciences
