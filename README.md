# LinkedIn Carousel Maker

A powerful web application for creating stunning LinkedIn carousel posts with ease. Design professional, eye-catching carousels with customizable themes, backgrounds, and content layouts.

![LinkedIn Carousel Maker](https://img.shields.io/badge/React-19.1-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue) ![Vite](https://img.shields.io/badge/Vite-7.1-purple)

## ✨ Features

### 🎨 Rich Customization
- **8 Background Patterns**: Dots, Circles, Triangles, Blobs, Waves, Grid, Hexagons, and Stars
- **Multiple Color Themes**: Pre-designed color combinations for professional aesthetics
- **Custom Branding**: Add your headshot, name, and LinkedIn handle

### 📝 Flexible Content Options
- **Slide Numbering**: Add sequential numbers to your slides
- **Icons & Emojis**: Enhance slides with visual elements
- **Bullet Points**: Create organized lists with custom styled bullets
- **Rich Text**: Standard title and paragraph content support

### 🎯 Easy-to-Use Interface
- **Drag & Drop**: Reorder slides with intuitive drag-and-drop
- **Live Preview**: See your changes in real-time
- **Export to PDF**: Download your carousel ready for LinkedIn

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/linkedin-carousel-maker.git

# Navigate to project directory
cd linkedin-carousel-maker

# Install dependencies
npm install

# Start development server
npm run dev
```

### Building for Production

```bash
npm run build
```

## 📖 Usage

1. **Edit Content**: Click on the edit tab to modify slide title, content, or bullet points
2. **Add Elements**: Optionally add slide numbers, icons, or emojis
3. **Customize Theme**: Choose from various background patterns and color schemes
4. **Add Branding**: Upload your headshot and add your details in the settings tab
5. **Arrange Slides**: Drag and drop slides to reorder them
6. **Download**: Click the download icon to export as PDF

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Ant Design** - UI components
- **TailwindCSS** - Styling
- **@react-pdf/renderer** - PDF generation
- **react-beautiful-dnd** - Drag and drop functionality

## 📂 Project Structure

```
src/
├── components/
│   ├── Background/       # Background pattern components
│   ├── Editor/          # Editor interface components
│   ├── Preview/         # Slide preview components
│   └── Renderer/        # Card rendering logic
├── hooks/               # React hooks
├── lib/                 # Utilities, types, and patterns
├── App.tsx
└── main.tsx
```

## 🎨 Customization

### Adding New Background Patterns

1. Create new SVG component in `src/components/Background/backgroundPatterns.tsx`
2. Add pattern to the backgrounds object in `src/components/Background/background.tsx`
3. Update the BACKGROUNDS array in `src/lib/types.ts`

### Adding New Color Themes

Add new color combinations to `THEMES` array in `src/lib/patterns.ts`:

```typescript
{
  primary: "#yourColor",
  secondary: "#yourColor",
  accent: "#yourColor"
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by professional LinkedIn carousel designs
- Built with modern React and TypeScript best practices
- Icons from Tabler Icons

## 📧 Contact

Your Name - [@yourhandle](https://linkedin.com/in/yourhandle)

Project Link: [https://github.com/yourusername/linkedin-carousel-maker](https://github.com/yourusername/linkedin-carousel-maker)

---

Made with ❤️ for the LinkedIn community
