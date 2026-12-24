import { HttpContextToken } from '@angular/common/http';

// Only trusted API requests should opt in to sending credentials.
export const REQUIRES_AUTH = new HttpContextToken(() => false);
