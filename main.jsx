import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { Mail, Lock, User, ArrowRight, Loader2 } from "lucide-react";

const fontElite = { fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', letterSpacing: '-0.02em' };

// --- TELA DE LOGIN ---
const LoginPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setError(true);
      setTimeout(() => setError(false), 2000); // Remove o erro após 2s
      return;
    }
    setLoading(true);
    // Simula uma conexão com o servidor de 2 segundos
    setTimeout(() => {
      setLoading(false);
      alert("Acesso Autorizado! Indo para o Dashboard...");
    }, 2000);
  };

  return (
    <div className="page-container">
      <div className="grid-background" />
      <div className={`auth-card ${error ? 'shake' : ''}`} style={{ borderColor: error ? '#ff4444' : 'rgba(255, 255, 255, 0.05)' }}>
        <div className="logo-area">
          <h2 style={{ ...fontElite, fontSize: '28px', margin: 0 }}>
             <span className="text-white">AI</span> <span className="text-green">INVESTMENT</span>
          </h2>
        </div>
        
        <div className="input-group">
          <label>EMAIL</label>
          <input 
            type="email" 
            placeholder="seu@email.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ borderColor: error && !email ? '#ff4444' : '' }}
          />
        </div>

        <div className="input-group">
          <label style={{ display: 'flex', justifyContent: 'space-between' }}>
            SENHA 
            <span className="forgot-link">Esqueceu a senha?</span>
          </label>
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ borderColor: error && !password ? '#ff4444' : '' }}
          />
        </div>

        <button className="btn-main" onClick={handleLogin} disabled={loading}>
          {loading ? <Loader2 className="spinner" size={20} /> : "ENTRAR NO SISTEMA"}
        </button>
        
        <p className="toggle-text">
          Novo por aqui? <span onClick={() => navigate('/cadastro')}>Criar Conta</span>
        </p>
      </div>
    </div>
  );
};

// --- TELA DE CADASTRO ---
const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/'); // Volta para o login após cadastrar
    }, 2000);
  };

  return (
    <div className="page-container">
      <div className="grid-background" />
      <div className="auth-card" style={{ borderImage: 'linear-gradient(to bottom, #8B5CF6, transparent) 1' }}>
        <div className="logo-area">
          <h2 style={{ ...fontElite, fontSize: '28px', margin: 0 }}>
             <span className="text-white">AI</span> <span className="text-purple">INVESTMENT</span>
          </h2>
          <p style={{ fontSize: '12px', opacity: 0.5, marginTop: '10px' }}>CADASTRO DE NOVO MEMBRO</p>
        </div>

        <div className="input-group"><label>NOME COMPLETO</label><input type="text" placeholder="Digite seu nome" /></div>
        <div className="input-group"><label>EMAIL</label><input type="email" placeholder="seu@email.com" /></div>
        <div className="input-group"><label>SENHA</label><input type="password" placeholder="••••••••" /></div>

        <button className="btn-main" style={{ background: 'linear-gradient(90deg, #8B5CF6, #6D28D9)' }} onClick={handleRegister} disabled={loading}>
          {loading ? <Loader2 className="spinner" size={20} /> : <>FINALIZAR CADASTRO <ArrowRight size={18} /></>}
        </button>
        
        <p className="toggle-text">Já possui acesso? <span onClick={() => navigate('/')} style={{ color: '#8B5CF6' }}>Fazer Login</span></p>
      </div>
    </div>
  );
};

// --- ESTILOS E APP ---
const App = () => (
  <Router>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
      body { background-color: #080808; color: white; font-family: 'Inter', sans-serif; margin: 0; overflow: hidden; }
      .page-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; position: relative; }
      .grid-background { position: absolute; top: 0; left: 0; right: 0; bottom: 0; pointer-events: none; background-image: linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px); background-size: 50px 50px; z-index: 0; }
      .auth-card { background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); padding: 50px; border-radius: 40px; width: 100%; maxWidth: 400px; backdrop-filter: blur(20px); position: relative; z-index: 1; transition: 0.3s; }
      .logo-area { text-align: center; margin-bottom: 40px; }
      .text-white { color: white; }
      .text-green { color: #00FF95; }
      .text-purple { color: #8B5CF6; }
      .input-group { margin-bottom: 25px; }
      .input-group label { display: block; font-size: 11px; font-weight: 900; opacity: 0.6; margin-bottom: 12px; letter-spacing: 1.5px; font-style: italic; }
      .forgot-link { color: #00FF95; font-size: 10px; text-decoration: underline; cursor: pointer; opacity: 0.8; }
      .input-group input { width: 100%; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); padding: 18px; border-radius: 15px; color: white; outline: none; box-sizing: border-box; transition: 0.3s; }
      .input-group input:focus { border-color: #00FF95; background: rgba(255, 255, 255, 0.06); }
      .btn-main { width: 100%; background: linear-gradient(90deg, #00FF95, #8B5CF6); border: none; padding: 20px; border-radius: 100px; color: black; font-weight: 900; font-style: italic; text-transform: uppercase; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; transition: 0.3s; }
      .btn-main:hover:not(:disabled) { transform: scale(1.03); box-shadow: 0 0 30px rgba(0, 255, 149, 0.3); }
      .btn-main:disabled { opacity: 0.7; cursor: not-allowed; }
      .toggle-text { margin-top: 25px; font-size: 13px; opacity: 0.5; text-align: center; }
      .toggle-text span { color: #00FF95; cursor: pointer; font-weight: 700; text-decoration: underline; }
      
      /* ANIMAÇÃO DE CARREGAMENTO */
      .spinner { animation: spin 1s linear infinite; }
      @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

      /* ANIMAÇÃO DE ERRO (TREMER) */
      .shake { animation: shake 0.4s ease-in-out; }
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-8px); }
        75% { transform: translateX(8px); }
      }
    `}</style>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/cadastro" element={<RegisterPage />} />
    </Routes>
  </Router>
);

const root = createRoot(document.getElementById("root"));
root.render(<App />);