# VitaScript - E-Prescription System with AI Autocomplete

VitaScript is a modern e-prescription system that features AI-powered autocompletion using OpenAI's GPT-4o model to assist healthcare providers in writing prescriptions efficiently and accurately.

## Features

- **Patient Selection**: Choose from a list of mock patients with medical histories
- **AI-Powered Autocomplete**: Intelligent suggestions for diagnoses, medications, dosages, and instructions
- **Context-Aware Suggestions**: Autocomplete considers patient information and previous entries
- **Prescription Preview**: Review the complete prescription before submission
- **Modern UI**: Clean, responsive interface for desktop and mobile use

## Tech Stack

- **Frontend**: Next.js with TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form for form validation and state management
- **AI Integration**: OpenAI API (GPT-4o) for intelligent autocompletion

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/vita-script.git
cd vita-script
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file from the example:
```bash
cp .env.example .env.local
```

4. Add your OpenAI API key to the `.env.local` file:
```
OPENAI_API_KEY=your_openai_api_key_here
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Select a patient from the list
2. Fill in the prescription form with the help of AI autocomplete
3. Use Tab key to accept autocomplete suggestions
4. Submit the form to see a preview of the prescription
5. Create a new prescription or return to the patient list

## Note

This application uses mock patient data for demonstration purposes — no real medical data is stored or transmitted. The AI autocomplete runs through a Next.js API route (server-side), so your OpenAI key is never exposed to the browser. In production, you would connect to a real patient database and add authentication.

## License

MIT — see [LICENSE](./LICENSE) for details.

