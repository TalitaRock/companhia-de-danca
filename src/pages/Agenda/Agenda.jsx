import React from 'react';
import './Agenda.css';

export default function Agenda() {
  const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const currentWeek = [17, 18, 19, 20, 21, 22, 23]; // Exemplo de dias do mês
  
  const events = [
    { id: 1, title: 'Ballet Clássico', time: '14:00 - 15:30', type: 'class', day: 18 },
    { id: 2, title: 'Ensaio Espetáculo', time: '16:00 - 18:00', type: 'rehearsal', day: 18 },
    { id: 3, title: 'Jazz Iniciante', time: '15:00 - 16:00', type: 'class', day: 19 },
    { id: 4, title: 'Dança Contemporânea', time: '19:00 - 20:30', type: 'class', day: 20 },
    { id: 5, title: 'Hip Hop', time: '14:00 - 15:30', type: 'class', day: 21 },
    { id: 6, title: 'Ensaio Geral', time: '09:00 - 12:00', type: 'rehearsal', day: 23 },
  ];

  return (
    <div className="agenda-page animate-fade-in">
      <header className="page-header flex-between">
        <div>
          <h1>Agenda de Aulas e Ensaios</h1>
          <p className="text-muted">Acompanhe a programação da semana.</p>
        </div>
        <div className="agenda-actions">
          <button className="btn btn-outline">Semana Anterior</button>
          <button className="btn btn-outline">Próxima Semana</button>
          <button className="btn btn-primary">+ Novo Evento</button>
        </div>
      </header>

      <section className="glass-panel">
        <div className="calendar-grid">
          {daysOfWeek.map((dayName, index) => {
            const dayNumber = currentWeek[index];
            const dayEvents = events.filter(e => e.day === dayNumber);
            
            return (
              <div key={index} className="calendar-day">
                <div className="day-header">
                  <span>{dayName}</span>
                  <span className="text-muted">{dayNumber}</span>
                </div>
                
                {dayEvents.map(event => (
                  <div 
                    key={event.id} 
                    className={`event-card ${event.type === 'class' ? 'event-class' : 'event-rehearsal'}`}
                  >
                    <span className="event-time">{event.time}</span>
                    <span className="event-title">{event.title}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
