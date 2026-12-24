export interface Product {
  readonly id: number;
  readonly name: string;
  readonly description: string;
  readonly priceInCents: number;
  readonly stock: number;
  readonly thumbnailUrl: string;
  readonly imageUrls: readonly string[];
}
