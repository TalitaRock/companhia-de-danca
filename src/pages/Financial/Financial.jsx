import React from 'react';
import './Financial.css';

export default function Financial() {
  const transactions = [
    { id: 'TRX-001', date: '16 Abr 2026', desc: 'Mensalidade Ballet', amount: '+ R$ 280,00', status: 'Recebido' },
    { id: 'TRX-002', date: '15 Abr 2026', desc: 'Mensalidade Jazz', amount: '+ R$ 180,00', status: 'Recebido' },
    { id: 'TRX-003', date: '12 Abr 2026', desc: 'Luz & Internet', amount: '- R$ 450,00', status: 'Pago' },
    { id: 'TRX-004', date: '10 Abr 2026', desc: 'Mensalidade Dança Cont.', amount: '+ R$ 200,00', status: 'Pendente' },
  ];

  return (
    <div className="financial-page animate-fade-in">
      <header className="page-header flex-between">
        <div>
          <h1>Controle Financeiro</h1>
          <p className="text-muted">Geração de mensalidades e conciliação.</p>
        </div>
      </header>

      <div className="finance-actions glass-panel">
        <div className="action-info">
          <h3>Geração Automática de Mensalidades</h3>
          <p className="text-muted">Processe as mensalidades do próximo mês para todos os alunos ativos.</p>
        </div>
        <button className="btn btn-primary" onClick={() => alert('Simulando a geração de cobranças...')}>
          Gerar Cobranças (Maio)
        </button>
      </div>

      <div className="dashboard-content mt-4">
        <section className="glass-panel tx-history">
          <div className="flex-between mb-4">
            <h3>Histórico de Transações</h3>
            <button className="btn btn-outline" style={{padding: '6px 12px', fontSize: '0.8rem'}}>Exportar Relatório</button>
          </div>
          
          <table className="modern-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Descrição</th>
                <th>Valor</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id}>
                  <td className="text-muted">{tx.date}</td>
                  <td className="font-semibold">{tx.desc}</td>
                  <td className={tx.amount.startsWith('+') ? 'text-success' : ''}>{tx.amount}</td>
                  <td>
                    <span className={`status-badge ${tx.status === 'Recebido' || tx.status === 'Pago' ? 'active' : 'inactive'}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <aside className="glass-panel billing-summary">
          <h3>Resumo de Faturamento</h3>
          <div className="summary-items mt-3">
            <div className="summary-item">
              <span className="text-muted">Total Recebido (Mês)</span>
              <span className="strong">R$ 38.400,00</span>
            </div>
            <div className="summary-item">
              <span className="text-muted">Previsão (Mês)</span>
              <span className="strong">R$ 45.280,00</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-item danger-item">
              <span className="text-danger">Inadimplência (Atraso)</span>
              <span className="text-danger strong">R$ 3.450,00</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
