import { useEffect, useState } from 'react';
import axios from 'axios';
import API from './api';
import './App.css';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api';
const emptyForm = { nome: '', email: '', telefone: '', cidade: '', estado: '', ativo: true };

function formatarTelefone(valor) {
  if (!valor) return '';
  const d = String(valor).replace(/\D/g, '');
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return valor;
}

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErro('');
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_BASE}/token/`, { username, password });
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('refresh_token', data.refresh);
      onLogin();
    } catch (err) {
      setErro(err.response?.data?.detail ?? 'Falha no login');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Bem-vindo</h2>
        <p className="subtitle">Entre com suas credenciais para continuar</p>
        <form onSubmit={submit} className="login-form">
          <input
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Usuário"
            required
          />
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Senha"
            required
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
          {erro && <div className="error-msg">{erro}</div>}
        </form>
      </div>
    </div>
  );
}

function Clientes({ onLogout }) {
  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editandoId, setEditandoId] = useState(null);
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  const [busca, setBusca] = useState('');

  async function carregar() {
    setLoading(true);
    setErro('');
    try {
      const { data } = await API.get('/clientes/');
      setClientes(Array.isArray(data) ? data : data.results ?? []);
    } catch (err) {
      if (err.response?.status === 401) onLogout();
      else setErro('Erro ao carregar clientes');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { carregar(); }, []);

  async function salvar(e) {
    e.preventDefault();
    setErro('');
    try {
      if (editandoId) {
        await API.put(`/clientes/${editandoId}/`, form);
      } else {
        await API.post('/clientes/', form);
      }
      setForm(emptyForm);
      setEditandoId(null);
      carregar();
    } catch (err) {
      setErro(JSON.stringify(err.response?.data ?? 'Erro ao salvar'));
    }
  }

  async function excluir(id) {
    if (!confirm('Excluir cliente?')) return;
    await API.delete(`/clientes/${id}/`);
    carregar();
  }

  function editar(c) {
    setEditandoId(c.id);
    setForm({
      nome: c.nome ?? '',
      email: c.email ?? '',
      telefone: c.telefone ?? '',
      cidade: c.cidade ?? '',
      estado: c.estado ?? '',
      ativo: c.ativo ?? true,
    });
  }

  function cancelarEdicao() {
    setEditandoId(null);
    setForm(emptyForm);
  }

  const total = clientes.length;
  const ativos = clientes.filter((c) => c.ativo).length;
  const inativos = total - ativos;
  const filtrados = clientes.filter((c) => {
    const q = busca.toLowerCase().trim();
    if (!q) return true;
    return (
      (c.nome ?? '').toLowerCase().includes(q) ||
      (c.email ?? '').toLowerCase().includes(q) ||
      (c.cidade ?? '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Gerenciamento de Clientes</h1>
        <button className="btn btn-ghost" onClick={onLogout}>Sair</button>
      </header>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Ativos</div>
          <div className="stat-value success">{ativos}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Inativos</div>
          <div className="stat-value danger">{inativos}</div>
        </div>
      </section>

      <div className="card">
        <h3 className="card-title">{editandoId ? 'Editar cliente' : 'Novo cliente'}</h3>
        <form onSubmit={salvar} className="form-grid">
          <input placeholder="Nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} required />
          <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input placeholder="Telefone (apenas números)" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
          <input placeholder="Cidade" value={form.cidade} onChange={(e) => setForm({ ...form, cidade: e.target.value })} />
          <input placeholder="UF" maxLength={2} value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value.toUpperCase() })} />
          <label className="checkbox-label">
            <input type="checkbox" checked={form.ativo} onChange={(e) => setForm({ ...form, ativo: e.target.checked })} />
            Cliente ativo
          </label>
          <div className="full" style={{ display: 'flex', gap: 8 }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              {editandoId ? 'Atualizar' : 'Criar'} cliente
            </button>
            {editandoId && (
              <button type="button" onClick={cancelarEdicao} className="btn btn-ghost">
                Cancelar
              </button>
            )}
          </div>
          {erro && <div className="error-msg full">{erro}</div>}
        </form>
      </div>

      <input
        className="input search-input"
        placeholder="Buscar por nome, email ou cidade..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Telefone</th>
              <th>Cidade</th>
              <th>UF</th>
              <th>Cadastro</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={8} className="empty-state">Carregando...</td></tr>
            )}
            {!loading && filtrados.map((c) => (
              <tr key={c.id}>
                <td>{c.nome}</td>
                <td>{c.email}</td>
                <td>{formatarTelefone(c.telefone)}</td>
                <td>{c.cidade}</td>
                <td>{c.estado}</td>
                <td>{c.data_criacao ? new Date(c.data_criacao).toLocaleDateString('pt-BR') : '-'}</td>
                <td>
                  <span className={`badge ${c.ativo ? 'badge-success' : 'badge-danger'}`}>
                    {c.ativo ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td>
                  <div className="actions-cell">
                    <button className="btn btn-sm btn-edit" onClick={() => editar(c)}>Editar</button>
                    <button className="btn btn-sm btn-danger" onClick={() => excluir(c.id)}>Excluir</button>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && filtrados.length === 0 && (
              <tr><td colSpan={8} className="empty-state">Nenhum cliente encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function App() {
  const [logado, setLogado] = useState(!!localStorage.getItem('access_token'));

  function logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setLogado(false);
  }

  return logado
    ? <Clientes onLogout={logout} />
    : <Login onLogin={() => setLogado(true)} />;
}

export default App;