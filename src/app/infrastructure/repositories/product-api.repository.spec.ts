import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { ProductApiRepository } from './product-api.repository';
import { product } from '../../testing/fixtures';

describe('ProductApiRepository', () => {
  const url = environment.apiBaseUrl + '/products';
  const dto = {
    id: 7,
    title: 'Tote',
    description: 'Canvas',
    price: 19.99,
    stock: 2,
    thumbnail: 'bloom.svg',
    images: ['bloom.svg']
  };
  let api: ProductApiRepository;
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), ProductApiRepository]
    });
    api = TestBed.inject(ProductApiRepository);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('requests a batch at the given offset and preserves the total', () => {
    api
      .getProducts(12, 12)
      .subscribe((page) => expect(page).toEqual({ products: [product], total: 13 }));
    const req = http.expectOne((r) => r.url === url && r.method === 'GET');
    expect(req.request.params.get('limit')).toBe('12');
    expect(req.request.params.get('skip')).toBe('12');
    req.flush({ products: [dto], total: 13, skip: 12, limit: 12 });
  });

  it('maps a detail response', () => {
    api.getProductById(7).subscribe((value) => expect(value).toEqual(product));
    http.expectOne(url + '/7').flush(dto);
  });

  it('treats a missing product as null', () => {
    api.getProductById(42).subscribe((value) => expect(value).toBeNull());
    http.expectOne(url + '/42').flush({}, { status: 404, statusText: 'Not found' });
  });

  it('propagates other failures so the page can retry', () => {
    const error = jasmine.createSpy();
    api.getProductById(7).subscribe({ error });
    http.expectOne(url + '/7').flush({}, { status: 503, statusText: 'Unavailable' });
    expect(error).toHaveBeenCalledWith(jasmine.objectContaining({ status: 503 }));
  });
});
