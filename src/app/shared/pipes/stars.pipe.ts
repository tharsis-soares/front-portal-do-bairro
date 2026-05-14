import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stars',
  standalone: true,
})
export class StarsPipe implements PipeTransform {
  transform(rating: number, maxStars: number = 5): boolean[] {
    const stars: boolean[] = [];
    for (let i = 0; i < maxStars; i++) {
      stars.push(i < Math.round(rating));
    }
    return stars;
  }
}
