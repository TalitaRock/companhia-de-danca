import React from 'react';
import './Dashboard.css';

export default function Dashboard() {
  const stats = [
    { label: 'Alunos Ativos', value: '432', trend: '+12%', type: 'success' },
    { label: 'Receita Prevista', value: 'R$ 45.280', trend: '+4%', type: 'success' },
    { label: 'Inadimplência', value: 'R$ 3.450', trend: '-2%', type: 'success' },
    { label: 'Novas Matrículas', value: '28', trend: '+15%', type: 'success' },
  ];

  const pendingPayments = [
    { id: 1, student: 'Marina Silva', class: 'Ballet Clássico Avançado', amount: 'R$ 280,00', days: 5 },
    { id: 2, student: 'Lucas Costa', class: 'Hip Hop Iniciante', amount: 'R$ 150,00', days: 12 },
    { id: 3, student: 'Ana Pereira', class: 'Dança Contemporânea', amount: 'R$ 200,00', days: 1 },
  ];

  return (
    <div className="dashboard animate-fade-in">
      <header className="dashboard-header flex-between">
        <div>
          <h1>Visão Geral</h1>
          <p className="text-muted">Bem-vindo(a) de volta! Aqui está o resumo da companhia.</p>
        </div>
        <button className="btn btn-primary">+ Nova Matrícula</button>
      </header>

      {/* KPI Stats */}
      <section className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card glass-panel">
            <h3 className="text-muted">{stat.label}</h3>
            <div className="stat-value-row flex-between">
              <span className="stat-value">{stat.value}</span>
              <span className={`stat-trend trend-${stat.type}`}>{stat.trend}</span>
            </div>
          </div>
        ))}
      </section>

      <div className="dashboard-content">
        {/* Main Chart Area Placeholder */}
        <section className="main-chart glass-panel">
          <div className="flex-between chart-header">
            <h3>Fluxo de Caixa (Mensalidades)</h3>
            <select className="glass-select"><option>Este Mês</option></select>
          </div>
          <div className="chart-placeholder flex-center">
            <div className="mock-bars">
              <div className="bar" style={{height: '60%'}}></div>
              <div className="bar" style={{height: '80%'}}></div>
              <div className="bar" style={{height: '40%'}}></div>
              <div className="bar" style={{height: '90%'}}></div>
              <div className="bar" style={{height: '100%'}}></div>
              <div className="bar" style={{height: '70%'}}></div>
            </div>
          </div>
        </section>

        {/* Side Panel: Inadimplencias */}
        <aside className="side-panel glass-panel">
          <div className="flex-between panel-header">
            <h3>Atenção: Inadimplentes</h3>
            <span className="badge danger">3 Alertas</span>
          </div>
          
          <div className="alerts-list">
            {pendingPayments.map(payment => (
              <div key={payment.id} className="alert-item">
                <div className="alert-info">
                  <h4>{payment.student}</h4>
                  <p className="text-muted">{payment.class}</p>
                </div>
                <div className="alert-amount text-danger">
                  {payment.amount} <br/>
                  <small>{payment.days} dias atraso</small>
                </div>
              </div>
            ))}
          </div>

          <button className="btn btn-outline full-width mt-3">Gerar Cobranças Auto.</button>
        </aside>
      </div>
    </div>
  );
}
