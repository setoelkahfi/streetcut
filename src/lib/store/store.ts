import { LazyStore } from "@tauri-apps/plugin-store";
import { ACCOUNT, DATA, SETTINGS } from "../crate/generated";

export function storeSettings() {
  const store = new LazyStore(SETTINGS);
  return store;
}

export function storeData() {
  const store = new LazyStore(DATA);
  return store;
}

export function storeAccount() {
  const store = new LazyStore(ACCOUNT);
  return store;
}
