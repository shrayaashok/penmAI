import Image from 'next/image';
import { MapPin, UserCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function BorewellMap() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-view');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Geofence Map</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border">
          {mapImage ? (
            <Image
              src={mapImage.imageUrl}
              alt={mapImage.description}
              fill
              className="object-cover"
              data-ai-hint={mapImage.imageHint}
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <p>Map not available</p>
            </div>
          )}

          {/* Borewell Marker 1 */}
          <div
            className="absolute"
            style={{ top: '40%', left: '50%', transform: 'translate(-50%, -50%)' }}
            title="Farmstead Well"
          >
            <MapPin className="w-8 h-8 text-primary drop-shadow-lg" fill="currentColor" />
          </div>

          {/* Borewell Marker 2 with radius */}
          <div
            className="absolute"
            style={{ top: '65%', left: '25%', transform: 'translate(-50%, -50%)' }}
          >
            <div className="relative flex items-center justify-center" title="Community Bore">
                <div className="absolute w-16 h-16 bg-primary/20 rounded-full animate-pulse"></div>
                <MapPin className="w-8 h-8 text-primary drop-shadow-lg" fill="currentColor" />
            </div>
          </div>
          
          {/* Intruder Marker */}
           <div
            className="absolute"
            style={{ top: '62%', left: '30%', transform: 'translate(-50%, -50%)' }}
            title="Proximity Breach"
          >
             <div className="relative flex items-center justify-center">
                <div className="absolute w-8 h-8 bg-destructive/50 rounded-full animate-ping"></div>
                <UserCircle2 className="w-6 h-6 text-destructive drop-shadow-lg" fill="white" />
            </div>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
