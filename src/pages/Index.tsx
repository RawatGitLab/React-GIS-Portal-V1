import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { MapView } from "@/components/MapView";
import { DrawingToolbar } from "@/components/DrawingToolbar";
import { NavigationToolbar } from "@/components/NavigationToolbar";
import { BasemapGallery } from "@/components/BasemapGallery";

const Index = () => {
  const [activeTool, setActiveTool] = useState<string>("");
  const [isBasemapOpen, setIsBasemapOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-map-background">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Header with Drawing Tools */}
        <header className="bg-toolbar-background border-b border-sidebar-border p-2 shadow-md z-10">
          <DrawingToolbar activeTool={activeTool} onToolChange={setActiveTool} />
        </header>
        
        {/* Map Container */}
        <div className="flex-1 relative">
          <MapView activeTool={activeTool} onToolDeactivate={() => setActiveTool("")} />
          
          {/* Navigation Toolbar - Bottom Left */}
          <div className="absolute bottom-4 left-4 z-20">
            <NavigationToolbar />
          </div>
          
          {/* Basemap Gallery - Top Right */}
          <div className="absolute top-4 right-4 z-20">
            <BasemapGallery 
              isOpen={isBasemapOpen} 
              onToggle={() => setIsBasemapOpen(!isBasemapOpen)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;