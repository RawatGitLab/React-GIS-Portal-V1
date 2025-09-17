import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  RotateCcw, 
  RotateCw, 
  Move,
  Power
} from "lucide-react";

const navigationTools = [
  { id: "zoomin", label: "Zoom In", icon: ZoomIn, color: "gis-blue" },
  { id: "zoomout", label: "Zoom Out", icon: ZoomOut, color: "gis-blue" },
  { id: "zoomfullext", label: "Full Extent", icon: Maximize, color: "gis-teal" },
  { id: "zoomprev", label: "Previous Extent", icon: RotateCcw, color: "gis-orange" },
  { id: "zoomnext", label: "Next Extent", icon: RotateCw, color: "gis-orange" },
  { id: "pan", label: "Pan", icon: Move, color: "gis-green" },
  { id: "deactivate", label: "Deactivate", icon: Power, color: "destructive" }
];

export const NavigationToolbar = () => {
  const handleNavigation = (toolId: string) => {
    const map = (window as any).arcgisMap;
    if (map) {
      console.log(`Navigation tool: ${toolId}`);
      // Integration with ArcGIS navigation toolbar would go here
    }
  };

  return (
    <Card className="p-2 bg-glass-background/95 backdrop-blur-sm border border-glass-border shadow-lg">
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-muted-foreground px-2 py-1">
          Navigation
        </div>
        
        <div className="grid grid-cols-2 gap-1">
          {navigationTools.map((tool) => {
            const Icon = tool.icon;
            
            return (
              <Tooltip key={tool.id}>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleNavigation(tool.id)}
                    className={`h-9 w-9 p-0 hover:bg-${tool.color}/10 hover:text-${tool.color} transition-all duration-200 hover:shadow-md`}
                  >
                    <Icon className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p className="font-medium">{tool.label}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    </Card>
  );
};