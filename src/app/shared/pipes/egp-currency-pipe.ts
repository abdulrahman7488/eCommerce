import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'egpCurrency',
  standalone: true
})
export class EgpCurrencyPipe implements PipeTransform {
  transform(value: number | undefined, ...args: unknown[]): string {
    if (value == null) return 'غير متاح';
    return value.toLocaleString('ar-EG') + ' ج.م';
  }
}
