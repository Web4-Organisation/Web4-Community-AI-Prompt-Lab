# Web4 Community AI Prompt Lab

Web4 Community AI Prompt Lab is an AI-powered prompt engineering studio designed for community owners and creators. Built with Next.js and leveraging cutting-edge AI, it provides a seamless experience for generating and refining high-quality prompts for social networks powered by Linkspreed and Web4.

<img width="1859" height="799" alt="image" src="https://github.com/user-attachments/assets/35035fae-af83-4055-826e-f6d5c159b5ea" />


## Features

- **AI Prompt Generation**: Create engaging prompts by specifying topic, tone, style, and length.
- **AI Prompt Refinement**: Iteratively improve existing prompts for maximum impact and engagement.
- **Sleek UI**: A clean, modern, and intuitive interface with a beautiful dark mode.
- **Easy Export**: Copy generated prompts to your clipboard with a single click.
- **Secure**: API keys are managed locally using environment variables, ready for production.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm, pnpm, or yarn

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-repo/promptforge.git
    cd promptforge
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env.local` file in the root of your project by copying the example file:

    ```bash
    cp .env.example .env.local
    ```

    Open `.env.local` and add your Google AI API key:

    ```
    GOOGLE_API_KEY=YOUR_API_KEY_HERE
    ```

### Running the Development Server

To start the development server, run:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.
