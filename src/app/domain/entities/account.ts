export interface Account {
  readonly username: string;
  readonly firstName: string;
}

export interface Credentials {
  readonly username: string;
  readonly password: string;
}

export interface Registration extends Credentials {
  readonly firstName: string;
}
