import { useState } from "react";
import { ChevronRight, Layers, Info, Map } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const layers = [
  {
    name: "COUNTRY",
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer/3",
    description: "Country boundary layer",
    color: "gis-blue"
  },
  {
    name: "STATES", 
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer/2",
    description: "States boundary layer",
    color: "gis-teal"
  },
  {
    name: "HIGHWAYS",
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer/1", 
    description: "Highways boundary layer",
    color: "gis-orange"
  },
  {
    name: "CITIES",
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer/0",
    description: "Cities boundary layer", 
    color: "gis-green"
  }
];

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`${isCollapsed ? 'w-16' : 'w-80'} bg-sidebar-background border-r border-sidebar-border shadow-lg transition-all duration-300 ease-in-out flex flex-col animate-slide-in`}>
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border bg-gradient-to-r from-gis-blue to-gis-teal">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <Map className="h-6 w-6 text-white" />
              <h1 className="text-lg font-bold text-white">GIS Portal</h1>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-md bg-white/20 text-white hover:bg-white/30 transition-colors"
          >
            <ChevronRight className={`h-4 w-4 transition-transform ${isCollapsed ? 'rotate-0' : 'rotate-180'}`} />
          </button>
        </div>
      </div>

      {/* Content */}
      {!isCollapsed && (
        <div className="flex-1 p-4 space-y-4 overflow-y-auto animate-fade-in">
          <Accordion type="single" defaultValue="layers" className="space-y-2">
            {/* Layers Section */}
            <AccordionItem value="layers" className="border-none">
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <AccordionTrigger className="hover:no-underline p-0">
                  <CardHeader className="pb-2 w-full">
                    <CardTitle className="flex items-center gap-2 text-sm">
                      <Layers className="h-4 w-4 text-gis-blue" />
                      Layers Info
                      <Badge variant="secondary" className="ml-auto">
                        {layers.length}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  <CardContent className="pt-0 space-y-3">
                    {layers.map((layer) => (
                      <div 
                        key={layer.name}
                        className="p-3 rounded-lg bg-accent/30 border border-accent hover:bg-accent/50 transition-colors group cursor-pointer"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-3 h-3 rounded-full bg-${layer.color}`} />
                          <a 
                            href={layer.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-sm text-gis-blue hover:text-gis-blue-dark transition-colors"
                          >
                            {layer.name}
                          </a>
                        </div>
                        <p className="text-xs text-muted-foreground">{layer.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>

            {/* Legend Section */}
            <AccordionItem value="legend" className="border-none">
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <AccordionTrigger className="hover:no-underline p-0">
                  <CardHeader className="pb-2 w-full">
                    <CardTitle className="flex items-center gap-2 text-sm">
                      <Map className="h-4 w-4 text-gis-teal" />
                      Legend
                    </CardTitle>
                  </CardHeader>
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  <CardContent className="pt-0">
                    <div id="legendDiv" className="min-h-24 p-4 rounded-lg bg-muted/30 text-center text-muted-foreground">
                      <p className="text-sm">Legend will appear here when layers are loaded</p>
                    </div>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>

            {/* Information Section */}
            <AccordionItem value="information" className="border-none">
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <AccordionTrigger className="hover:no-underline p-0">
                  <CardHeader className="pb-2 w-full">
                    <CardTitle className="flex items-center gap-2 text-sm">
                      <Info className="h-4 w-4 text-gis-purple" />
                      Information
                    </CardTitle>
                  </CardHeader>
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="p-3 rounded-lg bg-gis-blue-light border border-gis-blue/20">
                        <h4 className="font-medium text-sm text-gis-blue-dark mb-1">About This Map</h4>
                        <p className="text-xs text-muted-foreground">
                          Interactive GIS application featuring USA geographic data layers with drawing and navigation tools.
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-accent/30 border border-accent">
                        <h4 className="font-medium text-sm mb-1">Data Source</h4>
                        <p className="text-xs text-muted-foreground">
                          ArcGIS Sample Server 6 - USA MapServer
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>
          </Accordion>
        </div>
      )}

      {/* Collapsed Icons */}
      {isCollapsed && (
        <div className="flex-1 p-2 space-y-3 animate-fade-in">
          <div className="p-2 rounded-lg bg-gis-blue/10 hover:bg-gis-blue/20 transition-colors cursor-pointer" title="Layers">
            <Layers className="h-5 w-5 text-gis-blue mx-auto" />
          </div>
          <div className="p-2 rounded-lg bg-gis-teal/10 hover:bg-gis-teal/20 transition-colors cursor-pointer" title="Legend">
            <Map className="h-5 w-5 text-gis-teal mx-auto" />
          </div>
          <div className="p-2 rounded-lg bg-gis-purple/10 hover:bg-gis-purple/20 transition-colors cursor-pointer" title="Information">
            <Info className="h-5 w-5 text-gis-purple mx-auto" />
          </div>
        </div>
      )}
    </aside>
  );
};