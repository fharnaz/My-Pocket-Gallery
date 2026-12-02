# Pocket Gallery – User Research

## 1. User personas

### Raili – Accessibility-focused user
- Age: 72
- Has reduced central vision.
- Needs large, readable text and strong contrast.
- Uses screen readers when needed.
- Wants a comfortable and simple way to explore artwork.

### Mikko – Data-conscious mobile user
- Age: 19
- Often uses the app on a moving bus.
- Has an unstable internet connection.
- Wants to save mobile data.
- Needs simple controls that work with one hand.

## 2. User scenarios

**Scenario 1 – Finding artwork**

Raili opens Pocket Gallery and searches for a painting. She wants to see clear artwork pictures, readable titles, and artist names without struggling to read small text.

**Scenario 2 – Using the app on a bus**

Mikko searches for artwork while travelling. His internet connection is weak, so he wants smaller images and a simple way to continue using the app.

**Scenario 3 – Saving artwork**

Raili finds an interesting painting and saves it to her favourites. Later, she wants to open the saved artwork without an internet connection.

## 3. User journey – Finding and saving artwork

```mermaid
flowchart TD
 A[Open Pocket Gallery] --> B[Search for artwork]
 B --> C[View search results]
 C --> D[Select an artwork]
 D --> E[Read artwork details]
 E --> F[Save to favourites]
 F --> G[Open saved artwork later]
```

## 4. Usability test tasks

### Task 1 – Search for artwork
Ask the user to search for an artist or artwork.

Pass criteria:
- The user can enter a search.
- Results show artwork images, titles, and artist names.
- The user can open an artwork.

### Task 2 – Save a favourite
Ask the user to open an artwork and save it.

Pass criteria:
- The user can find the save button.
- The artwork appears in favourites.
- The saved artwork remains available after restarting the app.

### Task 3 – Change accessibility and data settings
Ask the user to enable High Contrast and Data Saver.

Pass criteria:
- Both settings can be changed.
- The interface responds to the settings.
- The settings remain selected after restarting the app.