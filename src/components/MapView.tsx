import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";

interface MapViewProps {
  activeTool: string;
  onToolDeactivate: () => void;
}

export const MapView = ({ activeTool, onToolDeactivate }: MapViewProps) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize ArcGIS map when component mounts
    if (mapRef.current) {
      // Add ArcGIS scripts dynamically
      const script = document.createElement('script');
      script.src = 'https://js.arcgis.com/3.32/';
      script.onload = initializeMap;
      document.head.appendChild(script);

      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://js.arcgis.com/3.32/esri/css/esri.css';
      document.head.appendChild(link);
    
      return () => {
        try {
          document.head.removeChild(script);
          document.head.removeChild(link);
        } catch (e) {
          // Elements may already be removed
        }
      };
    }
  }, []);

  const initializeMap = () => {
    // @ts-ignore - ArcGIS global objects
    if (typeof require !== 'undefined') {
      // @ts-ignore
      require([
        "esri/map",
        "esri/toolbars/draw",
        "esri/graphic",
        "esri/symbols/SimpleMarkerSymbol",
        "esri/symbols/SimpleLineSymbol", 
        "esri/symbols/SimpleFillSymbol",
        "esri/toolbars/navigation",
        "esri/layers/ArcGISDynamicMapServiceLayer",
        "esri/dijit/BasemapGallery",
        "esri/layers/FeatureLayer",
        "esri/dijit/Legend",
        "esri/dijit/HomeButton",
        "esri/Color",
        "dojo/_base/array"
      // @ts-ignore
      ], function(
        Map: any, Draw: any, Graphic: any, SimpleMarkerSymbol: any, 
        SimpleLineSymbol: any, SimpleFillSymbol: any, Navigation: any,
        ArcGISDynamicMapServiceLayer: any, BasemapGallery: any, 
        FeatureLayer: any, Legend: any, HomeButton: any, Color: any, arrayUtils: any
      ) {
        // Create map
        const map = new Map(mapRef.current, {
          center: [-85, 35],
          zoom: 4,
          basemap: "satellite",
          logo: false
        });

        // Add feature layers
        const layers = [
          new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer/0", {
            outFields: ['*'],
            mode: 1 // MODE_ONDEMAND
          }),
          new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer/1", {
            outFields: ['*'], 
            mode: 1
          }),
          new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer/2", {
            outFields: ['*'],
            mode: 1
          }),
          new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer/3", {
            outFields: ['*'],
            mode: 1
          })
        ];

        map.addLayers(layers);

        // Add legend
        map.on("layers-add-result", function(evt: any) {
          const layerInfo = arrayUtils.map(evt.layers, function(layer: any) {
            return { layer: layer.layer, title: layer.layer.name };
          });
          
          if (layerInfo.length > 0) {
            const legendDiv = document.getElementById("legendDiv");
            if (legendDiv) {
              const legend = new Legend({
                map: map,
                layerInfos: layerInfo
              }, legendDiv);
              legend.startup();
            }
          }
        });

        // Add home button
        const homeButton = new HomeButton({
          map: map
        });
        const homeButtonDiv = document.getElementById("homeButton");
        if (homeButtonDiv) {
          homeButton.startup();
          homeButtonDiv.appendChild(homeButton.domNode);
        }

        // Store map reference globally for other components
        (window as any).arcgisMap = map;
      });
    }
  };

  return (
    <div className="w-full h-full relative bg-map-background">
      {/* Map Container */}
      <div 
        ref={mapRef}
        className="w-full h-full"
        style={{ padding: 0, margin: 0 }}
      />
      
      {/* Home Button Container */}
      <div 
        id="homeButton"
        className="absolute top-4 left-4 z-10"
      />

      {/* Status Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-glass-background backdrop-blur-sm border-t border-glass-border p-2 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gis-blue" />
            <span className="text-sm text-muted-foreground">
              Ready for interaction
            </span>
          </div>
          
          {activeTool && (
            <Badge variant="outline" className="bg-glass-background">
              Active Tool: {activeTool}
            </Badge>
          )}
          
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-gis-green rounded-full animate-pulse" />
            <span className="text-xs text-muted-foreground">Connected</span>
          </div>
        </div>
      </div>
    </div>
  );
};