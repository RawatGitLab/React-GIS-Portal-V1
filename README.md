# GIS Portal - React Application

A modern Geographic Information System (GIS) web application built with React, TypeScript, and ArcGIS JavaScript API. This application provides interactive mapping capabilities with layer management, drawing tools, and navigation controls.

## 🚀 Features

### Core GIS Functionality
- **Interactive Map**: High-performance map rendering with ArcGIS JavaScript API
- **Layer Management**: Dynamic layer control with USA sample data (Cities, States, Highways, Country boundaries)
- **Drawing Tools**: Complete set of geometry drawing tools including points, lines, polygons, and freehand drawing
- **Navigation Controls**: Zoom, pan, extent management, and home button functionality
- **Basemap Gallery**: Multiple basemap options including satellite, streets, topographic, and more
- **Legend**: Dynamic legend generation based on active layers

### Modern UI/UX
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Glass Morphism**: Modern glass effect design with backdrop blur
- **Smooth Animations**: Fade-in, slide-in, and glow animations for enhanced user experience
- **Dark/Light Theme**: Automatic theme switching support
- **Collapsible Sidebar**: Space-efficient sidebar that can be collapsed for more map area
- **Tooltips**: Comprehensive tooltips for all tools and features

### Technical Excellence
- **TypeScript**: Full type safety and enhanced development experience
- **Modern React**: Built with React 18+ using hooks and functional components
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Component Architecture**: Modular, reusable components following best practices
- **Performance Optimized**: Efficient rendering and state management

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui component library
- **Mapping**: ArcGIS JavaScript API 3.32
- **Build Tool**: Vite
- **Routing**: React Router
- **State Management**: React Hooks
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gis-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎯 Usage

### Getting Started
1. Launch the application and you'll see the main map interface
2. Use the sidebar to explore different data layers
3. Select drawing tools from the top toolbar to add graphics to the map
4. Navigate using the controls in the bottom-left corner
5. Switch basemaps using the gallery in the top-right corner

### Drawing Tools
- **Point**: Click to place point markers
- **Multi Point**: Click multiple times to place several points
- **Line**: Click to start, click again to finish a straight line
- **Polyline**: Click multiple points to create connected line segments
- **Polygon**: Click points to create a closed shape
- **Freehand Tools**: Click and drag to draw freehand shapes
- **Geometric Shapes**: Draw arrows, triangles, circles, and ellipses

### Navigation
- **Zoom In/Out**: Use buttons or mouse wheel
- **Pan**: Drag the map or use the pan tool
- **Full Extent**: Reset to show entire map
- **Previous/Next Extent**: Navigate through zoom history
- **Home**: Return to initial map view

### Layer Management
- **Toggle Layers**: Click layer names to toggle visibility
- **Layer Information**: View metadata and descriptions
- **Legend**: See symbology for active layers

## 🎨 Design System

The application uses a custom design system with:

### Color Palette
- **Primary Blue**: `hsl(200, 95%, 40%)` - Main brand color
- **Teal**: `hsl(180, 85%, 45%)` - Secondary accent
- **Green**: `hsl(150, 85%, 45%)` - Success states
- **Orange**: `hsl(25, 95%, 55%)` - Warnings
- **Purple**: `hsl(270, 85%, 55%)` - Special features

### Typography
- **Font Family**: System font stack optimized for readability
- **Scale**: Carefully crafted type scale for hierarchy
- **Weight**: Regular (400) and medium (500) weights

### Spacing & Layout
- **Grid System**: Consistent spacing using Tailwind's spacing scale
- **Responsive Breakpoints**: Mobile-first responsive design
- **Component Spacing**: Harmonious spacing between UI elements

## 🔧 Configuration

### ArcGIS API
The application uses ArcGIS JavaScript API 3.32. The API is loaded dynamically when the map component initializes.

### Sample Data Sources
- **USA MapServer**: `https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer`
- **Layers**: Cities (0), Highways (1), States (2), Country (3)

### Environment Variables
No environment variables are required for basic functionality. All map services use publicly available ArcGIS sample servers.

## 📱 Browser Support

- **Chrome**: 88+
- **Firefox**: 78+
- **Safari**: 14+
- **Edge**: 88+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use semantic commit messages
- Ensure all components are properly typed
- Write tests for new functionality
- Follow the existing code style

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Esri** for providing the ArcGIS JavaScript API and sample data
- **shadcn/ui** for the excellent component library
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide** for the beautiful icon set

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Built with ❤️ using modern web technologies**