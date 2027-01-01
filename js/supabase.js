// ===================================
// IMPÉRIOS - CONEXÃO COM SUPABASE
// ===================================

if (!window.supabase || !window.supabase.createClient) {
  throw new Error("Biblioteca do Supabase não foi carregada.");
}

if (!CONFIG.supabaseUrl || !CONFIG.supabaseKey) {
  throw new Error("Configurações do Supabase não encontradas.");
}

// Criar conexão com o banco de dados
window.supabaseClient = window.supabase.createClient(
  CONFIG.supabaseUrl,
  CONFIG.supabaseKey
);

console.log("IMPÉRIOS: conexão com Supabase preparada!");
