import React from 'react';
import './Sidebar.css';

export default function Sidebar({ currentTab, setCurrentTab }) {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo-icon"></div>
        <h2 className="text-gradient">SOMOS</h2>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          <li>
            <a href="#" className={currentTab === 'dashboard' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setCurrentTab('dashboard'); }}>
              <i className="icon-home" /> Dashboard
            </a>
          </li>
          <li>
            <a href="#" className={currentTab === 'students' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setCurrentTab('students'); }}>
              <i className="icon-users" /> Turmas & Alunos
            </a>
          </li>
          <li>
            <a href="#" className={currentTab === 'agenda' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setCurrentTab('agenda'); }}>
              <i className="icon-calendar" /> Agenda
            </a>
          </li>
          <li>
            <a href="#" className={currentTab === 'financial' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setCurrentTab('financial'); }}>
              <i className="icon-dollar" /> Financeiro
            </a>
          </li>
          <li><a href="#"><i className="icon-star" /> Espetáculos</a></li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">A</div>
          <div className="user-info">
            <span className="user-name">Admin</span>
            <span className="user-role">Coordenador</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
