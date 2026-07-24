import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MaharashtraMap from '../components/MaharashtraMap';
import TimelineChart from '../components/TimelineChart';
import { kpiCards, districtData, recentMembers, mockMembers } from '../data/mockData';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');

  /* ─── MEMBER FILTERS ─── */
  const [search, setSearch] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('All');
  const [filterGender, setFilterGender] = useState('All');
  const [filterOccupation, setFilterOccupation] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const allDistricts = useMemo(() => ['All', ...new Set(mockMembers.map(m => m.district))], []);
  const allOccupations = useMemo(() => ['All', ...new Set(mockMembers.map(m => m.occupation))], []);

  const filteredMembers = useMemo(() => {
    return mockMembers.filter(m => {
      if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterDistrict !== 'All' && m.district !== filterDistrict) return false;
      if (filterGender !== 'All' && m.gender !== filterGender) return false;
      if (filterOccupation !== 'All' && m.occupation !== filterOccupation) return false;
      if (filterStatus !== 'All' && m.status !== filterStatus) return false;
      return true;
    });
  }, [search, filterDistrict, filterGender, filterOccupation, filterStatus]);

  const totalPages = Math.ceil(filteredMembers.length / perPage);
  const pagedMembers = filteredMembers.slice((page - 1) * perPage, page * perPage);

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
          <img src="https://res.cloudinary.com/dgooptuqc/image/upload/v1784540584/images_h03pny.jpg" alt="MNS" style={{ width: '32px', borderRadius: '4px', marginRight: '12px' }} />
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
            onClick={() => { setActiveTab(tab); setPage(1); }}
            className={`admin__tab ${activeTab === tab ? 'admin__tab--active' : ''}`}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* ─── CONTENT ─── */}
      <div className="admin__content">
        <AnimatePresence mode="wait">
          {/* ═══ OVERVIEW TAB ═══ */}
          {activeTab === 'Overview' && (
            <motion.div
              key="Overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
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
                      {card.pulse && <span className="kpi-card__pulse" />}
                      {card.value}
                    </div>
                    <div className="kpi-card__label">{card.label}</div>
                    <div className="kpi-card__sub">{card.sub}</div>
                  </motion.div>
                ))}
              </div>

              <div className="admin__middle-row">
                <div className="admin__map-card">
                  <h2 className="admin__map-title">📍 Maharashtra — Registration Density</h2>
                  <MaharashtraMap />
                </div>
                <div className="admin__leaderboard">
                  <h2 className="admin__leaderboard-title">Top Districts 🔥</h2>
                  {topDistricts.map((district, i) => (
                    <div key={district.name} className="leaderboard-item" style={{ animationDelay: `${i * 0.08}s` }}>
                      <div className={`leaderboard-item__rank ${i < 3 ? 'leaderboard-item__rank--top3' : ''}`}>
                        {i + 1}
                      </div>
                      <div className="leaderboard-item__info">
                        <div className="leaderboard-item__name">{district.name}</div>
                        <div className="leaderboard-item__bar-track">
                          <div className="leaderboard-item__bar-fill" style={{ width: `${(district.registrations / maxReg) * 100}%` }} />
                        </div>
                      </div>
                      <div className="leaderboard-item__count">{district.registrations.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="admin__bottom-row">
                <div className="admin__chart-card">
                  <h2 className="admin__chart-title">📊 Registration Timeline — Last 24 Hours</h2>
                  <TimelineChart />
                </div>
                <div className="admin__feed-card">
                  <h2 className="admin__feed-title">
                    Live Feed — Recent Members
                    <span className="admin__feed-live"><span className="admin__feed-live-dot" /> LIVE</span>
                  </h2>
                  {recentMembers.map((member, i) => (
                    <div key={member.name} className="feed-row" style={{ animationDelay: `${i * 0.1}s` }}>
                      <div className="feed-row__avatar">{member.initials}</div>
                      <div className="feed-row__info">
                        <div className="feed-row__name">{member.name}</div>
                        <div className="feed-row__district">{member.district}</div>
                      </div>
                      <div className="feed-row__time">{member.timeAgo}</div>
                      {i < 3 && <span className="feed-row__badge">NEW</span>}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ═══ MEMBERS TAB ═══ */}
          {activeTab === 'Members' && (
            <motion.div
              key="Members"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {/* Filter Bar */}
              <div className="admin__filters">
                <div className="admin__filters-search">
                  <input
                    type="text"
                    placeholder="🔍 Search by name..."
                    value={search}
                    onChange={e => { setSearch(e.target.value); setPage(1); }}
                    className="admin__filters-input"
                  />
                </div>
                <select value={filterDistrict} onChange={e => { setFilterDistrict(e.target.value); setPage(1); }} className="admin__filters-select">
                  {allDistricts.map(d => <option key={d} value={d}>{d === 'All' ? '📍 All Districts' : d}</option>)}
                </select>
                <select value={filterGender} onChange={e => { setFilterGender(e.target.value); setPage(1); }} className="admin__filters-select">
                  <option value="All">👤 All Genders</option>
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                </select>
                <select value={filterOccupation} onChange={e => { setFilterOccupation(e.target.value); setPage(1); }} className="admin__filters-select">
                  {allOccupations.map(o => <option key={o} value={o}>{o === 'All' ? '💼 All Occupations' : o}</option>)}
                </select>
                <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }} className="admin__filters-select">
                  <option value="All">📋 All Status</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>

              {/* Results count */}
              <div className="admin__results-count">
                Showing <strong>{filteredMembers.length}</strong> of {mockMembers.length} members
              </div>

              {/* Table */}
              <div className="admin__table-wrapper">
                <table className="admin__table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Gender</th>
                      <th>Age</th>
                      <th>District</th>
                      <th>Occupation</th>
                      <th>Join Date</th>
                      <th>Status</th>
                      <th>Member ID</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedMembers.map((m, idx) => (
                      <tr key={m.id} className={idx % 2 === 0 ? 'admin__table-row--even' : ''}>
                        <td>{m.id}</td>
                        <td>
                          <div className="admin__table-name">
                            <span className="admin__table-avatar">{m.name.split(' ').map(n => n[0]).join('')}</span>
                            {m.name}
                          </div>
                        </td>
                        <td>{m.gender === 'M' ? '♂ Male' : '♀ Female'}</td>
                        <td>{m.age}</td>
                        <td>{m.district}</td>
                        <td>{m.occupation}</td>
                        <td>{m.joinDate}</td>
                        <td>
                          <span className={`admin__table-status ${m.status === 'Active' ? 'admin__table-status--active' : 'admin__table-status--pending'}`}>
                            {m.status}
                          </span>
                        </td>
                        <td className="admin__table-id">{m.membershipId}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="admin__pagination">
                <button
                  className="admin__pagination-btn"
                  disabled={page <= 1}
                  onClick={() => setPage(p => p - 1)}
                >← Prev</button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    className={`admin__pagination-num ${page === i + 1 ? 'admin__pagination-num--active' : ''}`}
                    onClick={() => setPage(i + 1)}
                  >{i + 1}</button>
                ))}
                <button
                  className="admin__pagination-btn"
                  disabled={page >= totalPages}
                  onClick={() => setPage(p => p + 1)}
                >Next →</button>
              </div>
            </motion.div>
          )}

          {/* ═══ MAP TAB ═══ */}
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
