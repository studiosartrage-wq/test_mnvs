import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MaharashtraMap from '../components/MaharashtraMap';
import TimelineChart from '../components/TimelineChart';
import { kpiCards, districtData, recentMembers } from '../data/mockData';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');

  /* Top districts for leaderboard */
  const topDistricts = [...districtData]
    .sort((a, b) => b.registrations - a.registrations)
    .slice(0, 8);

  const maxReg = topDistricts[0]?.registrations || 1;

  const adminTabs = ['Overview', 'Members', 'Map', 'Reports', 'Settings'];

  return (
    <div className="admin">
      {/* ─── HEADER ─── */}
      <header className="admin__header">
        <div className="admin__header-left">
          <img src="/images/mns_logo.png" alt="MNS" style={{ width: '32px', borderRadius: '4px', marginRight: '12px' }} />
          <span className="admin__header-title">MNS Admin Portal</span>
        </div>
        <div className="admin__header-right">
          <span className="admin__header-logout">Logout</span>
          <span>|</span>
          <span className="admin__header-user">Amit Thackeray</span>
        </div>
      </header>

      {/* ─── NAV TABS ─── */}
      <nav className="admin__tabs">
        {adminTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`admin__tab ${activeTab === tab ? 'admin__tab--active' : ''}`}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* ─── CONTENT ─── */}
      <div className="admin__content">
        <AnimatePresence mode="wait">
          {activeTab === 'Overview' && (
            <motion.div
              key="Overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* ─── KPI ROW ─── */}
              <div className="admin__kpi-row">
                {kpiCards.map((card, i) => (
                  <motion.div
                    key={card.label}
                    className="kpi-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                  >
                    <div className="kpi-card__icon">{card.icon}</div>
                    <div className="kpi-card__value">
                      {card.pulse && (
                        <span className="kpi-card__pulse" />
                      )}
                      {card.value}
                    </div>
                    <div className="kpi-card__label">{card.label}</div>
                    <div className="kpi-card__sub">{card.sub}</div>
                  </motion.div>
                ))}
              </div>

              {/* ─── MIDDLE ROW: MAP + LEADERBOARD ─── */}
              <div className="admin__middle-row">
                {/* Map */}
                <div className="admin__map-card">
                  <h2 className="admin__map-title">
                    📍 Maharashtra — Registration Density
                  </h2>
                  <MaharashtraMap />
                </div>

                {/* Leaderboard */}
                <div className="admin__leaderboard">
                  <h2 className="admin__leaderboard-title">Top Districts 🔥</h2>
                  {topDistricts.map((district, i) => (
                    <div
                      key={district.name}
                      className="leaderboard-item"
                      style={{ animationDelay: `${i * 0.08}s` }}
                    >
                      <div
                        className={`leaderboard-item__rank ${
                          i < 3 ? 'leaderboard-item__rank--top3' : ''
                        }`}
                      >
                        {i + 1}
                      </div>
                      <div className="leaderboard-item__info">
                        <div className="leaderboard-item__name">{district.name}</div>
                        <div className="leaderboard-item__bar-track">
                          <div
                            className="leaderboard-item__bar-fill"
                            style={{
                              width: `${(district.registrations / maxReg) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                      <div className="leaderboard-item__count">
                        {district.registrations.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ─── BOTTOM ROW: CHART + LIVE FEED ─── */}
              <div className="admin__bottom-row">
                <div className="admin__chart-card">
                  <h2 className="admin__chart-title">
                    📊 Registration Timeline — Last 24 Hours
                  </h2>
                  <TimelineChart />
                </div>

                <div className="admin__feed-card">
                  <h2 className="admin__feed-title">
                    Live Feed — Recent Members
                    <span className="admin__feed-live">
                      <span className="admin__feed-live-dot" />
                      LIVE
                    </span>
                  </h2>

                  {recentMembers.map((member, i) => (
                    <div
                      key={member.name}
                      className="feed-row"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    >
                      <div className="feed-row__avatar">{member.initials}</div>
                      <div className="feed-row__info">
                        <div className="feed-row__name">{member.name}</div>
                        <div className="feed-row__district">{member.district}</div>
                      </div>
                      <div className="feed-row__time">{member.timeAgo}</div>
                      {i < 3 && (
                        <span className="feed-row__badge">NEW</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Map' && (
            <motion.div
              key="Map"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', background: '#222', padding: '24px', borderRadius: '16px' }}
            >
              <h2 className="admin__map-title" style={{ fontSize: '24px', marginBottom: '24px' }}>
                📍 Full Interactive Map View
              </h2>
              <MaharashtraMap />
            </motion.div>
          )}

          {activeTab === 'Members' && (
            <motion.div
              key="Members"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="admin__feed-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h2 className="admin__feed-title">All Members Directory</h2>
                {recentMembers.map((member, i) => (
                  <div key={member.name} className="feed-row">
                    <div className="feed-row__avatar">{member.initials}</div>
                    <div className="feed-row__info">
                      <div className="feed-row__name">{member.name}</div>
                      <div className="feed-row__district">{member.district}</div>
                    </div>
                    <div className="feed-row__time">{member.timeAgo}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {(activeTab === 'Reports' || activeTab === 'Settings') && (
            <motion.div
              key="Other"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ textAlign: 'center', padding: '100px 0', color: '#666' }}
            >
              <h2>{activeTab} Module</h2>
              <p>This module is currently under development.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
