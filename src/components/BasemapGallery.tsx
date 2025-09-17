import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Map, ChevronDown, ChevronUp } from "lucide-react";

interface BasemapGalleryProps {
  isOpen: boolean;
  onToggle: () => void;
}

const basemaps = [
  { id: "satellite", name: "Satellite", description: "High-resolution satellite imagery" },
  { id: "streets", name: "Streets", description: "Detailed street map with labels" },
  { id: "hybrid", name: "Hybrid", description: "Satellite imagery with street labels" },
  { id: "topo", name: "Topographic", description: "Topographic map with terrain details" },
  { id: "gray", name: "Light Gray", description: "Neutral gray canvas for data overlay" },
  { id: "dark-gray", name: "Dark Gray", description: "Dark neutral canvas" },
  { id: "oceans", name: "Oceans", description: "Detailed ocean and bathymetry data" },
  { id: "terrain", name: "Terrain", description: "Shaded relief with land cover" },
  { id: "osm", name: "OpenStreetMap", description: "Collaborative street map data" }
];

export const BasemapGallery = ({ isOpen, onToggle }: BasemapGalleryProps) => {
  const handleBasemapChange = (basemapId: string) => {
    const map = (window as any).arcgisMap;
    if (map) {
      console.log(`Changing basemap to: ${basemapId}`);
      // Integration with ArcGIS basemap gallery would go here
    }
  };

  return (
    <Card className="bg-glass-background/95 backdrop-blur-sm border border-glass-border shadow-lg animate-fade-in">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Map className="h-4 w-4 text-gis-blue" />
            Switch Basemap
          </CardTitle>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggle}
                className="h-8 w-8 p-0 hover:bg-accent"
              >
                {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{isOpen ? "Collapse" : "Expand"} basemap gallery</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </CardHeader>
      
      {isOpen && (
        <CardContent className="pt-0">
          <div 
            className="grid grid-cols-3 gap-2 max-h-60 overflow-y-auto"
            style={{ width: "300px" }}
          >
            {basemaps.map((basemap) => (
              <Tooltip key={basemap.id}>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-16 p-2 flex flex-col items-center justify-center gap-1 hover:bg-gis-blue/10 hover:border-gis-blue transition-all duration-200 hover:shadow-md"
                    onClick={() => handleBasemapChange(basemap.id)}
                  >
                    <div className="w-full h-8 bg-gradient-to-br from-gis-blue/20 to-gis-teal/20 rounded border" />
                    <span className="text-xs font-medium truncate w-full text-center">
                      {basemap.name}
                    </span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">
                  <div className="space-y-1">
                    <p className="font-medium">{basemap.name}</p>
                    <p className="text-xs text-muted-foreground max-w-48">
                      {basemap.description}
                    </p>
                  </div>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
          
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                Current: Satellite
              </span>
              <Badge variant="secondary" className="text-xs">
                {basemaps.length} available
              </Badge>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
};