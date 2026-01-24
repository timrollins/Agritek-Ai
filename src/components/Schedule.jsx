// components/Schedule.js
import React, { useState } from 'react';
import '../styles/Schedule.css';

function Schedule({ userLocation }) {
  const [timeframe, setTimeframe] = useState('week');

  const scheduleData = {
    week: [
      { day: 'Monday', tasks: ['Water Matooke', 'Check maize for pests'], weather: '☀️' },
      { day: 'Tuesday', tasks: ['Weed bean field', 'Apply fertilizer'], weather: '⛅' },
      { day: 'Wednesday', tasks: ['Plant new cassava', 'Water seedlings'], weather: '🌧️' },
      { day: 'Thursday', tasks: ['Harvest mature beans', 'Prune coffee plants'], weather: '☀️' },
      { day: 'Friday', tasks: ['Mulch around trees', 'Check irrigation'], weather: '⛅' },
      { day: 'Saturday', tasks: ['Market produce', 'Restock supplies'], weather: '☀️' },
      { day: 'Sunday', tasks: ['Plan next week', 'Maintain tools'], weather: '🌧️' },
    ],
    month: [
      { week: 'Week 1', focus: 'Planting season preparation', tasks: 4 },
      { week: 'Week 2', focus: 'First weeding and fertilizing', tasks: 3 },
      { week: 'Week 3', focus: 'Pest control monitoring', tasks: 2 },
      { week: 'Week 4', focus: 'Harvest early crops', tasks: 5 },
    ]
  };

  const upcomingHarvest = [
    { crop: 'Beans', daysLeft: 10, area: 'Field A', ready: true },
    { crop: 'Maize', daysLeft: 25, area: 'Field B', ready: false },
    { crop: 'Vegetables', daysLeft: 5, area: 'Garden', ready: true },
  ];

  return (
    <div className="schedule">
      <div className="schedule-header">
        <h2>My Farming Schedule</h2>
        <div className="timeframe-selector">
          <button 
            className={`timeframe-btn ${timeframe === 'week' ? 'active' : ''}`}
            onClick={() => setTimeframe('week')}
          >
            Weekly View
          </button>
          <button 
            className={`timeframe-btn ${timeframe === 'month' ? 'active' : ''}`}
            onClick={() => setTimeframe('month')}
          >
            Monthly View
          </button>
        </div>
      </div>

      <div className="schedule-content">
        <div className="main-schedule">
          <h3>{timeframe === 'week' ? 'This Week' : 'This Month'}</h3>
          
          {timeframe === 'week' ? (
            <div className="weekly-schedule">
              {scheduleData.week.map((day, index) => (
                <div key={index} className="day-card">
                  <div className="day-header">
                    <h4>{day.day}</h4>
                    <span className="weather-icon">{day.weather}</span>
                  </div>
                  <ul className="task-list">
                    {day.tasks.map((task, taskIndex) => (
                      <li key={taskIndex} className="task-item">
                        <input type="checkbox" id={`task-${index}-${taskIndex}`} />
                        <label htmlFor={`task-${index}-${taskIndex}`}>{task}</label>
                      </li>
                    ))}
                  </ul>
                  <button className="add-task-btn">+ Add Task</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="monthly-schedule">
              {scheduleData.month.map((week, index) => (
                <div key={index} className="week-card">
                  <h4>{week.week}</h4>
                  <p className="focus-area">{week.focus}</p>
                  <div className="task-count">
                    <span className="count">{week.tasks}</span> tasks
                  </div>
                  <button className="view-week-btn">View Details</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="schedule-sidebar">
          <div className="sidebar-card">
            <h3>📅 Upcoming Harvest</h3>
            {upcomingHarvest.map((crop, index) => (
              <div key={index} className={`harvest-item ${crop.ready ? 'ready' : ''}`}>
                <div className="harvest-crop">
                  <strong>{crop.crop}</strong>
                  <small>{crop.area}</small>
                </div>
                <div className="harvest-time">
                  {crop.ready ? 'Ready!' : `${crop.daysLeft} days`}
                </div>
              </div>
            ))}
          </div>

          <div className="sidebar-card">
            <h3>📝 Quick Add Task</h3>
            <form className="quick-add-form">
              <input type="text" placeholder="Task description" />
              <select>
                <option>Today</option>
                <option>Tomorrow</option>
                <option>This week</option>
                <option>Next week</option>
              </select>
              <select>
                <option>High Priority</option>
                <option>Medium Priority</option>
                <option>Low Priority</option>
              </select>
              <button type="submit" className="add-btn">Add to Schedule</button>
            </form>
          </div>

          <div className="sidebar-card">
            <h3>📊 Progress</h3>
            <div className="progress-stats">
              <div className="stat">
                <div className="stat-value">12</div>
                <div className="stat-label">Tasks this week</div>
              </div>
              <div className="stat">
                <div className="stat-value">75%</div>
                <div className="stat-label">Completion rate</div>
              </div>
              <div className="stat">
                <div className="stat-value">3</div>
                <div className="stat-label">Harvest ready</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Schedule;