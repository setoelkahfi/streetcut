/* This file is generated and managed by tsync */

/**
 * Generate:
 * tsync -i src-tauri/src/ -o src/lib/crate/generated.ts
 */
export const SETTINGS = ".settings.dat";

export const K_HAPTIC_FEEDBACK = "haptic_feedback";

export const DATA = ".data.dat";

export const K_SAVED_RESTAURANTS = "saved_restaurants";

export const ACCOUNT = ".account.dat";

export const K_STORE_ACCESS_TOKEN = "access_token";

export interface TokenResponse {
  access_token: string;
  expires_in: number;
  refresh_token?: string;
  refresh_token_expires_in?: string;
  scope: string;
  token_type: string;
}

export interface OauthRedirect {
  code: string;
  scope: string;
  authuser: number;
  prompt: string;
}

export interface UserInfo {
  id: string;
  email: string;
  verified_email: boolean;
  name: string;
  given_name: string;
  family_name: string;
  picture: string;
}
