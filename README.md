# 💱 Currency Converter

A responsive React application that converts amounts between currencies using live exchange rates from a public API. Built with React, Vite, and Tailwind CSS.

## ✨ Features

- **Real-time Exchange Rates**: Fetches live exchange rates from [exchangerate.host](https://exchangerate.host)
- **Currency Selection**: Dynamic dropdowns populated with all supported currencies
- **Amount Conversion**: Convert any amount between currencies with instant results
- **Swap Functionality**: Quickly swap source and target currencies
- **Rate Display**: Shows the current exchange rate and last updated timestamp
- **Responsive Design**: Mobile-friendly UI that works on all devices
- **Error Handling**: Graceful error messages for API failures
- **Loading States**: Visual feedback during API requests

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd currency-converter
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **exchangerate.host API** - Free exchange rate API (no API key required)

## 📦 Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Vite and configure the build settings
4. Deploy!

The app will be live at `https://your-project.vercel.app`

### Alternative: Deploy to Netlify

1. Push your code to GitHub
2. Import your repository in [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy!

## 📁 Project Structure

```
currency-converter/
├── src/
│   ├── components/
│   │   ├── Converter.jsx      # Main conversion component
│   │   ├── CurrencySelect.jsx # Currency dropdown
│   │   ├── AmountInput.jsx    # Amount input with validation
│   │   └── RateInfo.jsx       # Rate display component
│   ├── App.jsx                # Root component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles with Tailwind
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎯 Usage

1. Enter an amount in the input field
2. Select the source currency (From)
3. Select the target currency (To)
4. The converted amount will appear automatically
5. Use the "Swap" button to quickly switch currencies
6. View the current exchange rate and last updated time below

## 🔧 API Information

This app uses the [exchangerate.host](https://exchangerate.host) API:
- **Free tier**: No API key required
- **CORS enabled**: Works directly from the browser
- **Rate limits**: Generous free tier for development

## 📝 License

MIT License - feel free to use this project for learning or as a starting point for your own projects.

## 🙏 Acknowledgments

- [exchangerate.host](https://exchangerate.host) for providing free exchange rate data
- [Vite](https://vite.dev) for the excellent build tool
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework
