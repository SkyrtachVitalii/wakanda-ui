# Test Task Report: Interactive Scene Experience

## 🔗 Links
- **Live Deployment:** [INSERT_YOUR_VERCEL_LINK_HERE]
- **Video Walkthrough:** [INSERT_YOUR_GOOGLE_DRIVE_LINK_HERE]
- **Source Code:** [This Repository]

## 🛠 Approach & Architecture (The "Why")
**The Creative Challenge:**
The original website relied heavily on a 3D WebGL model for navigation. My goal was to replace this with a creative 2D solution while maintaining the cinematic and immersive feel.

**My Solution:**
I implemented a **"Scene Map" concept based on a hexagonal grid system**.
1.  **Navigation:** Instead of rotating a 3D model, users traverse "sectors" via an interactive HUD-style map. This fits the "Wakanda/Sci-Fi" aesthetic perfectly.
2.  **Immersion:** I used **Parallax Effects** (calculating mouse position relative to layers) to give depth to 2D static images, simulating a 3D environment without the heavy performance cost of WebGL.
3.  **Transitions:** I utilized `Framer Motion` for complex "Warp Speed" transitions between scenes to maintain dynamic flow.

**Architecture:**
- **React:** Chosen for component reusability (Waypoints, Hotspots) and state management.
- **Framer Motion:** Used for orchestration of entrance/exit animations and the "Warp" effect.
- **Component Structure:**
    - `SceneMap`: Handles global navigation logic.
    - `Waypoint`: Renders the current scene content.
    - `App.jsx`: Acts as the central controller for game state (`loading` -> `gate` -> `inside`).

## 💡 Technical Highlights (The "How")
**1. Custom Scene Transition Logic:**
The most challenging part was synchronizing the "Warp" animation with the state change. I implemented a sequence where the `isTransitioning` state triggers an overlay, and the content update happens mid-animation (via `setTimeout`), preventing visual glitches and ensuring a smooth "jump" between sectors.

**2. Z-Index & Event Propagation Management:**
I encountered issues with overlaying the Hexagonal Map over the parallax layers. I solved this by strictly managing CSS stacking contexts (`z-index`) and implementing `e.stopPropagation()` on interactive map elements to prevent conflict with the background click listeners.

## 🤖 AI Tool Usage
In accordance with the guidelines, I used AI tools (Gemini) for the following purposes:
- **Refactoring:** To clean up the `SceneMap` component structure and optimize CSS for the hexagonal grid.
- **Debugging:** To resolve specific CSS `pointer-events` issues where overlay elements were not clickable.
- **Boilerplate:** Generating initial data structures for the `WAYPOINTS_DATA` array to save time.
*All logic implementation and architectural decisions were finalized and reviewed manually.*

## 💭 Reflection
**Limitations:**
- Currently, the background images are static. With more time, I would implement generative Canvas particles to add "dust" or "energy" floating in the background for more life.
- Asset loading could be further optimized with progressive image loading.

**Conclusion:**
This solution meets the requirement of a "scroll-driven, immersive experience" by replacing the literal 3D model with a stylized, performant 2D interface that honors the original design language.