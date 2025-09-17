import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { 
  MapPin, 
  MoreHorizontal, 
  Minus, 
  GitBranch, 
  Hexagon, 
  PenTool, 
  Triangle,
  ArrowRight,
  Circle,
  Ellipsis
} from "lucide-react";

interface DrawingToolbarProps {
  activeTool: string;
  onToolChange: (tool: string) => void;
}

const drawingTools = [
  { id: "POINT", label: "Point", icon: MapPin, description: "Draw points on the map" },
  { id: "MULTI_POINT", label: "Multi Point", icon: MoreHorizontal, description: "Draw multiple points" },
  { id: "LINE", label: "Line", icon: Minus, description: "Draw straight lines" },
  { id: "POLYLINE", label: "Polyline", icon: GitBranch, description: "Draw connected line segments" },
  { id: "POLYGON", label: "Polygon", icon: Hexagon, description: "Draw closed polygons" },
  { id: "FREEHAND_POLYLINE", label: "Freehand Polyline", icon: PenTool, description: "Draw freehand lines" },
  { id: "FREEHAND_POLYGON", label: "Freehand Polygon", icon: PenTool, description: "Draw freehand polygons" },
  { id: "ARROW", label: "Arrow", icon: ArrowRight, description: "Draw arrows" },
  { id: "TRIANGLE", label: "Triangle", icon: Triangle, description: "Draw triangles" },
  { id: "CIRCLE", label: "Circle", icon: Circle, description: "Draw circles" },
  { id: "ELLIPSE", label: "Ellipse", icon: Ellipsis, description: "Draw ellipses" }
];

export const DrawingToolbar = ({ activeTool, onToolChange }: DrawingToolbarProps) => {
  const handleToolClick = (toolId: string) => {
    if (activeTool === toolId) {
      onToolChange("");
    } else {
      onToolChange(toolId);
      
      // Activate drawing tool via ArcGIS API
      const map = (window as any).arcgisMap;
      if (map) {
        // This would integrate with the ArcGIS drawing toolbar
        console.log(`Activating tool: ${toolId}`);
      }
    }
  };

  return (
    <div className="flex items-center gap-1 p-1 bg-card rounded-lg shadow-sm border border-border">
      <div className="flex items-center gap-1">
        <span className="text-sm font-medium text-muted-foreground px-2">Drawing Tools:</span>
        
        {drawingTools.slice(0, 5).map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          
          return (
            <Tooltip key={tool.id}>
              <TooltipTrigger asChild>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleToolClick(tool.id)}
                  className={`h-9 w-9 p-0 ${isActive ? 'bg-gis-blue hover:bg-gis-blue-dark shadow-glow' : 'hover:bg-accent'} transition-all duration-200`}
                >
                  <Icon className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-medium">{tool.label}</p>
                <p className="text-xs text-muted-foreground">{tool.description}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
        
        <Separator orientation="vertical" className="h-6 mx-1" />
        
        {drawingTools.slice(5, 7).map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          
          return (
            <Tooltip key={tool.id}>
              <TooltipTrigger asChild>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleToolClick(tool.id)}
                  className={`h-9 w-9 p-0 ${isActive ? 'bg-gis-teal hover:bg-gis-teal/80 shadow-glow' : 'hover:bg-accent'} transition-all duration-200`}
                >
                  <Icon className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-medium">{tool.label}</p>
                <p className="text-xs text-muted-foreground">{tool.description}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
        
        <Separator orientation="vertical" className="h-6 mx-1" />
        
        {drawingTools.slice(7).map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          
          return (
            <Tooltip key={tool.id}>
              <TooltipTrigger asChild>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleToolClick(tool.id)}
                  className={`h-9 w-9 p-0 ${isActive ? 'bg-gis-purple hover:bg-gis-purple/80 shadow-glow' : 'hover:bg-accent'} transition-all duration-200`}
                >
                  <Icon className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-medium">{tool.label}</p>
                <p className="text-xs text-muted-foreground">{tool.description}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
};