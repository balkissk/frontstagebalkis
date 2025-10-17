import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'regionFilter'
})
export class RegionFilterPipe implements PipeTransform {
  transform(destinations: any[], selectedRegion: string): any[] {
    if (!destinations) return [];
    if (!selectedRegion || selectedRegion === 'Best off') return destinations;
    return destinations.filter(dest => dest.region === selectedRegion);
  }
}
