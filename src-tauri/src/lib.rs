mod oauth;

use {
    oauth::command_get_consent_url::get_consent_url, oauth::command_get_profile::get_profile,
    oauth::command_get_token::get_token, oauth::command_start_server::start_server,
};

#[macro_use]
extern crate dotenv_codegen;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(
            tauri_plugin_log::Builder::new()
                .level(tauri_plugin_log::log::LevelFilter::Info)
                .build(),
        )
        .plugin(tauri_plugin_store::Builder::new().build())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_haptics::init())
        .plugin(tauri_plugin_oauth::init())
        .invoke_handler(tauri::generate_handler![
            start_server,
            get_token,
            get_profile,
            get_consent_url,
        ])
        .run(tauri::generate_context!())
        .expect("Error while running tauri application");
}
