import { useState, useEffect } from 'react';
import styles from './EPIs.module.css';

export const EPIsUso = () => {
  const [loading, setLoading] = useState(false);
  const [episUso, setEpisUso] = useState([]);
  const [funcionarios, setFuncionarios] = useState([]);
  const [epis, setEpis] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [formData, setFormData] = useState({
    funcionario_id: '',
    epi_id: '',
    observacoes: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [episUsoRes, funcRes, episRes] = await Promise.all([
        fetch('/api/epis-uso'),
        fetch('/api/funcionarios'),
        fetch('/api/epis')
      ]);

      const episUsoData = await episUsoRes.json();
      const funcData = await funcRes.json();
      const episData = await episRes.json();

      setEpisUso(episUsoData);
      setFuncionarios(funcData);
      setEpis(episData.filter(epi => epi.quantidade_disponivel > 0));
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch('/api/epis-uso', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Erro ao registrar entrega de EPI');
      }

      setMessage({ type: 'success', text: 'EPI entregue com sucesso!' });
      setFormData({ funcionario_id: '', epi_id: '', observacoes: '' });
      fetchData();
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleDevolver = async (id) => {
    if (!confirm('Confirma a devolução deste EPI?')) return;

    try {
      const response = await fetch(`/api/epis-uso/${id}/devolver`, {
        method: 'POST'
      });

      if (!response.ok) {
        throw new Error('Erro ao registrar devolução');
      }

      setMessage({ type: 'success', text: 'Devolução registrada com sucesso!' });
      fetchData();
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>EPIs em Uso</h1>
      
      <div className={styles.container}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Registrar Entrega de EPI</h2>
          
          {message.text && (
            <div className={`${styles.message} ${styles[message.type]}`}>
              {message.text}
            </div>
          )}

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Funcionário *</label>
              <select 
                name="funcionario_id"
                className={styles.select}
                value={formData.funcionario_id}
                onChange={handleChange}
                required
              >
                <option value="">Selecione o funcionário...</option>
                {funcionarios.map((func) => (
                  <option key={func.id} value={func.id}>
                    {func.nome} - {func.setor}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>EPI *</label>
              <select 
                name="epi_id"
                className={styles.select}
                value={formData.epi_id}
                onChange={handleChange}
                required
              >
                <option value="">Selecione o EPI...</option>
                {epis.map((epi) => (
                  <option key={epi.id} value={epi.id}>
                    {epi.nome} (Disponível: {epi.quantidade_disponivel})
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Observações</label>
              <textarea 
                name="observacoes"
                className={styles.textarea}
                value={formData.observacoes}
                onChange={handleChange}
                placeholder="Informações adicionais sobre a entrega..."
              />
            </div>

            <button 
              type="submit" 
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? 'Registrando...' : 'Registrar Entrega'}
            </button>
          </form>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Histórico de Entregas</h2>
          
          {episUso.length === 0 ? (
            <div className={styles.loading}>Nenhuma entrega registrada ainda</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Funcionário</th>
                    <th>EPI</th>
                    <th>Data Entrega</th>
                    <th>Data Devolução</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {episUso.map((item) => {
                    const isDevolvido = !!item.data_devolucao;
                    
                    return (
                      <tr key={item.id}>
                        <td style={{ fontWeight: 600 }}>{item.funcionario_nome}</td>
                        <td>{item.epi_nome}</td>
                        <td>{new Date(item.data_entrega).toLocaleDateString('pt-BR')}</td>
                        <td>
                          {isDevolvido 
                            ? new Date(item.data_devolucao).toLocaleDateString('pt-BR')
                            : '-'}
                        </td>
                        <td>
                          <span className={`${styles.badge} ${isDevolvido ? styles.success : styles.warning}`}>
                            {isDevolvido ? 'Devolvido' : 'Em uso'}
                          </span>
                        </td>
                        <td>
                          {!isDevolvido && (
                            <button
                              onClick={() => handleDevolver(item.id)}
                              style={{
                                padding: '0.375rem 0.75rem',
                                background: 'var(--primary-blue)',
                                color: 'white',
                                borderRadius: '6px',
                                fontSize: '0.75rem',
                                fontWeight: 500
                              }}
                            >
                              Devolver
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
