import { useEffect, useState } from "react";
import { useLang } from "../context/LanguageContext";
import { SupportedLanguage } from "../utils/i18n";
import haptics from "./../utils/haptics";
import { debug, error } from "@tauri-apps/plugin-log";
import { invoke } from "@tauri-apps/api/core";
import { OauthRedirect, TokenResponse } from "../lib/crate/generated";
import { listen } from "@tauri-apps/api/event";
import { openUrl } from "@tauri-apps/plugin-opener";
import { useAccount } from "../context/AccountContext";
import { cancel } from "@fabianlars/tauri-plugin-oauth";

export default function Profile() {
  const handleNavClick = async () => {
    await haptics.navigation();
  };
  const { t, lang, setLang } = useLang();
  const { user, onLoggedIn, onLoggedOut } = useAccount();
  const isRTL = lang === "fa";
  const dir = isRTL ? "rtl" : "ltr";
  const align = isRTL ? "text-right" : "text-left";
  const [port, setPort] = useState<number>();

  const handleOAuthLogin = async (provider: "google" | "apple") => {
    try {
      // Handle all operations in the Rust backend.
      const port = await invoke<number>("start_server");
      setPort(port);
      debug(`OAuth server started on port ${port}`);
      // Tauri OAuth plugin server.
      const redirectUri = `http://localhost:${port}`;
      if (provider === "google") {
        const baseUrl = await invoke<string>("get_consent_url", {
          redirectUri,
        });
        debug(`Google OAuth URL: ${baseUrl}`);
        await openUrl(baseUrl);
      }
    } catch (e) {
      error(`Error: ${e}`);
    }
  };

  const handleLogout = async () => {
    onLoggedOut();
  };

  // Don't forget to stop the server when you're done
  async function stopOAuthServer() {
    if (!port) return;

    try {
      await cancel(port);
      console.log("OAuth server stopped");
    } catch (error) {
      console.error("Error stopping OAuth server:", error);
    }
  }

  const init = async () => {
    try {
      // Listen for OAuth emitted events from the Rust backend.
      await listen<OauthRedirect>("oauth_redirect_uri", async (event) => {
        debug(
          `Received OAuth redirect event: ${JSON.stringify(event.payload)}`,
        );
        const oauthRedirect = event.payload;
        // Handle the redirect event here
        try {
          const res = await invoke<TokenResponse>("get_token", {
            oauthRedirect,
          });
          debug(`OAuth response: ${JSON.stringify(res)}`);
          onLoggedIn("google", res.access_token);
          await stopOAuthServer();
        } catch (e) {
          error(`Error processing OAuth response: ${JSON.stringify(e)}`);
        }
      });
    } catch (e) {
      error(`Error listening OAuth event: ${e}`);
    }
  };

  useEffect(() => {
    init();
    return () => {
      stopOAuthServer();
    };
  });

  return (
    <section dir={dir} className={`flex flex-col items-center py-8 ${align}`}>
      {user && (
        <>
          {/* Profile Header */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center space-x-4 mb-4">
              <img
                src={user.picture}
                alt="Avatar"
                className="w-20 h-20 mb-4 rounded-full border-4 border-food-orange  bg-gradient-to-br from-food-orange to-food-red "
              />
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {user.name}
                </h2>
              </div>
            </div>
            <div className="px-8 py-4 mt-2 w-full max-w-xs">
              <button
                onClick={async () => {
                  await haptics.buttonPress();
                  await handleLogout();
                }}
                className="w-full bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-700 font-medium rounded-lg px-4 py-3 flex items-center justify-center gap-3 transition-colors border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-sm"
                aria-label={t.googleOAuthLogin}
              >
                {t.logout}
              </button>
            </div>
          </div>
        </>
      )}
      {/* LOGGED OUT */}
      {!user && (
        <div className=" rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-4 mb-4">
            {t.oAuthLoginExplanation}
          </div>
          <button
            onClick={async () => {
              await haptics.buttonPress();
              await handleOAuthLogin("google");
            }}
            className="w-full bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-700 font-medium rounded-lg px-4 py-3 flex items-center justify-center gap-3 transition-colors border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-sm"
            aria-label={t.googleOAuthLogin}
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span className="text-sm font-medium leading-none">
              {t.googleOAuthLogin}
            </span>
          </button>
        </div>
      )}
      <div className="bg-white/80 shadow rounded-xl px-8 py-4 mt-2 w-full max-w-xs">
        <h2 className="text-lg font-bold mb-2 text-blue-700">App Settings</h2>
        <div>
          <select
            className="rounded border px-2 py-1 bg-white text-sm text-blue-700 cursor-pointer shadow"
            value={lang}
            onClick={handleNavClick}
            onChange={(e) => setLang(e.target.value as SupportedLanguage)}
            aria-label="Change language"
          >
            <option value="fa">فارسی</option>
            <option value="en">English</option>
            <option value="sv">Svenska</option>
          </select>
        </div>
      </div>
    </section>
  );
}
