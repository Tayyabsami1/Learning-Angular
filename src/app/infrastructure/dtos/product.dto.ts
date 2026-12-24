export interface ProductDto {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly price: number;
  readonly stock: number;
  readonly thumbnail: string;
  readonly images: readonly string[];
}
