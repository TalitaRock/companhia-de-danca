import React from 'react';
import './Students.css';

export default function Students() {
  const students = [
    { id: 101, name: 'Marina Silva', class: 'Ballet Clássico Avançado', status: 'Ativo', payment: 'Em Dia' },
    { id: 102, name: 'Lucas Costa', class: 'Hip Hop Iniciante', status: 'Ativo', payment: 'Atrasado' },
    { id: 103, name: 'Ana Pereira', class: 'Dança Contemporânea', status: 'Ativo', payment: 'Em Dia' },
    { id: 104, name: 'Julia Martins', class: 'Jazz', status: 'Inativo', payment: 'Em Dia' },
    { id: 105, name: 'Pedro Souza', class: 'Ballet Infantil', status: 'Ativo', payment: 'Atrasado' },
  ];

  return (
    <div className="students-page animate-fade-in">
      <header className="page-header flex-between">
        <div>
          <h1>Gestão de Alunos</h1>
          <p className="text-muted">Acompanhe matrículas e controle as turmas.</p>
        </div>
        <div className="header-actions">
          <input type="text" placeholder="Buscar aluno..." className="glass-input" />
          <button className="btn btn-primary">+ Novo Aluno</button>
        </div>
      </header>

      <section className="table-container glass-panel">
        <table className="modern-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Turma</th>
              <th>Status</th>
              <th>Mensalidade</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td>#{student.id}</td>
                <td className="font-semibold">{student.name}</td>
                <td>{student.class}</td>
                <td>
                  <span className={`status-badge ${student.status === 'Ativo' ? 'active' : 'inactive'}`}>
                    {student.status}
                  </span>
                </td>
                <td>
                  <span className={`status-tag ${student.payment === 'Em Dia' ? 'success' : 'danger'}`}>
                    {student.payment}
                  </span>
                </td>
                <td>
                  <button className="action-btn">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
