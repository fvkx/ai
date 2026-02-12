# **App Name**: WanderAI

## Core Features:

- Personalized Trip Plan Generation: Generates a trip plan tailored to the user's selected city, date, time, and points of interest using an AI planning tool. The LLM uses a planning tool to decide if the POIs are relavent, given the temporal context
- Map Integration: Displays suggested locations on an integrated Google Maps interface, providing users with visual context for the AI-generated trip plan.
- City Input: Allows users to enter their desired destination city to initiate the trip planning process.
- Date/Time Selection: Enables users to specify the date and time for their trip, influencing the AI's planning decisions.
- API Chat Bot Integration: Integrates with the API located at http://127.0.0.1:1234 for handling model interactions (GET /api/v1/models, POST /api/v1/chat, POST /api/v1/models/load, POST/api/v1/models/download, GET /api/v1/models/download/status/:job_id).

## Style Guidelines:

- Primary color: Deep sky blue (#4988F6) to evoke a sense of exploration and trust.
- Background color: Light blue (#E2EBF9) for a clean and airy feel.
- Accent color: Light Purple (#B288F3) to add a playful, creative touch and guide user attention.
- Body and headline font: 'Inter' (sans-serif) for a modern and readable interface.
- Use outline-style icons representing travel, location, and time.
- A clean, card-based layout to present trip options clearly.
- Subtle transition animations when displaying the trip details