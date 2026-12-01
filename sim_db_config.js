// ===== 模擬結果要存在哪個資料庫 =====
// 空白（預設）= 跟 config.js 的 SUPABASE_URL / SUPABASE_KEY 同一個資料庫（例如乙班），學生只要記一組網址和金鑰
// 那個資料庫要先在 Supabase 的 SQL Editor 執行過一次 sim_db_schema.sql（建立 sim_run、sim_station、sim_rep 三張表）
// 只有想把模擬結果存到「另一個」資料庫時，才在下面填那個資料庫的網址和 publishable key
// 絕對不要放 secret key（sb_secret_ 開頭）或 service_role key
window.SIM_DB = {
  URL: "",
  KEY: "",
};
