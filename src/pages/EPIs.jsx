import { useState, useEffect } from 'react';
import styles from './EPIs.module.css';

export const EPIs = () => {
  const [loading, setLoading] = useState(false);
  const [epis, setEpis] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [formData, setFormData] = useState({
    nome: '',
    categoria: '',
    validade: '',
    fabricante: '',
    ca: '',
    foto_url: '',
    descricao: '',
    quantidade_total: ''
  });

  useEffect(() => {
    fetchEpis();
  }, []);

  const fetchEpis = async () => {
    try {
      const response = await fetch('/api/epis');
      const data = await response.json();
      setEpis(data);
    } catch (error) {
      console.error('Erro ao carregar EPIs:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch('/api/epis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Erro ao cadastrar EPI');
      }

      setMessage({ type: 'success', text: 'EPI cadastrado com sucesso!' });
      setFormData({
        nome: '',
        categoria: '',
        validade: '',
        fabricante: '',
        ca: '',
        foto_url: '',
        descricao: '',
        quantidade_total: ''
      });
      fetchEpis();
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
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
      <h1 style={{ marginBottom: '2rem' }}>Gerenciamento de EPIs</h1>
      
      <div className={styles.container}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Cadastrar Novo EPI</h2>
          
          {message.text && (
            <div className={`${styles.message} ${styles[message.type]}`}>
              {message.text}
            </div>
          )}

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Nome do EPI *</label>
              <input 
                type="text"
                name="nome"
                className={styles.input}
                value={formData.nome}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Categoria *</label>
              <select 
                name="categoria"
                className={styles.select}
                value={formData.categoria}
                onChange={handleChange}
                required
              >
                <option value="">Selecione...</option>
                <option value="Proteção Cabeça">Proteção Cabeça</option>
                <option value="Proteção Olhos">Proteção Olhos</option>
                <option value="Proteção Auditiva">Proteção Auditiva</option>
                <option value="Proteção Respiratória">Proteção Respiratória</option>
                <option value="Proteção Mãos">Proteção Mãos</option>
                <option value="Proteção Pés">Proteção Pés</option>
                <option value="Proteção Corpo">Proteção Corpo</option>
                <option value="Proteção Altura">Proteção Altura</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Validade</label>
              <input 
                type="date"
                name="validade"
                className={styles.input}
                value={formData.validade}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Fabricante</label>
              <input 
                type="text"
                name="fabricante"
                className={styles.input}
                value={formData.fabricante}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>CA (Certificado de Aprovação)</label>
              <input 
                type="text"
                name="ca"
                className={styles.input}
                value={formData.ca}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>URL da Foto</label>
              <input 
                type="url"
                name="foto_url"
                className={styles.input}
                value={formData.foto_url}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Quantidade Total *</label>
              <input 
                type="number"
                name="quantidade_total"
                className={styles.input}
                value={formData.quantidade_total}
                onChange={handleChange}
                min="0"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Descrição</label>
              <textarea 
                name="descricao"
                className={styles.textarea}
                value={formData.descricao}
                onChange={handleChange}
              />
            </div>

            <button 
              type="submit" 
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? 'Cadastrando...' : 'Cadastrar EPI'}
            </button>
          </form>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>EPIs Cadastrados</h2>
          
          {epis.length === 0 ? (
            <div className={styles.loading}>Nenhum EPI cadastrado ainda</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Categoria</th>
                    <th>CA</th>
                    <th>Validade</th>
                    <th>Qtd. Total</th>
                    <th>Qtd. Disponível</th>
                  </tr>
                </thead>
                <tbody>
                  {epis.map((epi) => (
                    <tr key={epi.id}>
                      <td style={{ fontWeight: 600 }}>{epi.nome}</td>
                      <td>
                        <span className={`${styles.badge} ${styles.primary}`}>
                          {epi.categoria}
                        </span>
                      </td>
                      <td>{epi.ca || '-'}</td>
                      <td>{epi.validade ? new Date(epi.validade).toLocaleDateString('pt-BR') : '-'}</td>
                      <td>{epi.quantidade_total}</td>
                      <td>
                        <span className={`${styles.badge} ${epi.quantidade_disponivel > 0 ? styles.success : styles.warning}`}>
                          {epi.quantidade_disponivel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
