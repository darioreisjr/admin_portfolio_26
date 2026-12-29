export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  data: {
    accessToken: string;
    tokenType: string;
    expiresIn: number;
  };
  meta: {
    timestamp: string;
  };
}
