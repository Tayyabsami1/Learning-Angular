import { HttpClient, HttpContext, HttpErrorResponse } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { appConfig } from '../../app.config';
import { AuthSession, HttpState } from '@infrastructure/services';
import { REQUIRES_AUTH } from '@infrastructure/tokens';

describe('HTTP interceptors', () => {
  let client: HttpClient;
  let backend: HttpTestingController;
  let state: HttpState;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, provideHttpClientTesting()]
    });
    client = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
    state = TestBed.inject(HttpState);
  });

  afterEach(() => backend.verify());

  it('only sends the session token on opted-in requests without credentials', () => {
    TestBed.inject(AuthSession).accessToken.set('test-token');
    const context = new HttpContext().set(REQUIRES_AUTH, true);
    client.get('/public').subscribe();
    client.get('/orders', { context }).subscribe();
    client.get('/custom', { context, headers: { Authorization: 'custom' } }).subscribe();

    const requests = backend.match(() => true);
    expect(requests.map((r) => r.request.headers.get('Authorization'))).toEqual([
      null,
      'Bearer test-token',
      'custom'
    ]);
    requests.forEach((r) => r.flush([]));
  });

  it('tracks overlapping requests through completion and cancellation', () => {
    client.get('/first').subscribe();
    const second = client.get('/second').subscribe();
    backend.expectOne('/first').flush([]);
    expect(state.isLoading()).toBeTrue();
    backend.expectOne('/second');
    second.unsubscribe();
    expect(state.isLoading()).toBeFalse();
  });

  it('records failures and forwards the HTTP error to the caller', () => {
    const onError = jasmine.createSpy();
    client.get('/orders').subscribe({ error: onError });
    backend.expectOne('/orders').flush({}, { status: 503, statusText: 'Unavailable' });
    expect(onError).toHaveBeenCalledWith(jasmine.any(HttpErrorResponse));
    expect(state.errorMessage()).toContain('503');
    expect(state.isLoading()).toBeFalse();
  });

  it('logs method, status and duration without request data', () => {
    const debug = spyOn(console, 'debug');
    client.post('/private', { secret: 'private' }).subscribe();
    backend.expectOne('/private').flush({});
    expect(debug).toHaveBeenCalledOnceWith(
      jasmine.stringMatching(/^\[HTTP\] POST 200 \(\d+ ms\)$/)
    );
  });
});
