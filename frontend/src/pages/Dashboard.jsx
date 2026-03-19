import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import LiveChat from "../components/LiveChat";
import "./Dashboard.css";

const COURSE_ICONS = {
  "Web & Mobile App Development": "fa-laptop-code",
  "Artificial Intelligence": "fa-brain",
  "Graphic Design": "fa-palette",
  "Cybersecurity": "fa-shield-alt",
  "Cloud Computing": "fa-cloud",
  "Data Science": "fa-chart-bar",
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [chatOpen, setChatOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const courseIcon = COURSE_ICONS[user?.course] || "fa-book";
  const initials = user?.fullName
    ? user.fullName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  const stats = [
    { label: "Course Progress", value: "64%", icon: "fa-chart-line", color: "#1a7a4c" },
    { label: "Assignments Done", value: "12/18", icon: "fa-tasks", color: "#f0a500" },
    { label: "Attendance", value: "87%", icon: "fa-calendar-check", color: "#3b82f6" },
    { label: "Rank in Batch", value: "#3", icon: "fa-trophy", color: "#8b5cf6" },
  ];

  const schedule = [
    { time: "10:00 AM", subject: "HTML & CSS Fundamentals", instructor: "Sir Ahmed", status: "done" },
    { time: "12:00 PM", subject: "JavaScript ES6+", instructor: "Sir Bilal", status: "live" },
    { time: "02:00 PM", subject: "React Components", instructor: "Sir Usman", status: "upcoming" },
    { time: "04:00 PM", subject: "Node.js Basics", instructor: "Sir Tariq", status: "upcoming" },
  ];

  const announcements = [
    { title: "Mid-Term Exams Schedule Released", date: "Dec 20", type: "exam", urgent: true },
    { title: "New Module: React Advanced Hooks", date: "Dec 18", type: "lesson", urgent: false },
    { title: "Guest Lecture: Industry Expert Session", date: "Dec 22", type: "event", urgent: false },
    { title: "Assignment 7 Deadline Extended to Dec 28", date: "Dec 25", type: "assignment", urgent: false },
  ];

  const navItems = [
    { id: "overview", icon: "fa-home", label: "Overview" },
    { id: "schedule", icon: "fa-calendar", label: "Schedule" },
    { id: "announcements", icon: "fa-bell", label: "Notices" },
    { id: "profile", icon: "fa-user", label: "My Profile" },
  ];

  const goTo = (id) => { setActiveTab(id); setSidebarOpen(false); };

  return (
    <div className={`dashboard-wrap ${sidebarOpen ? "sb-open" : ""}`}>
      <aside className="sidebar">
        <div className="sb-brand">
          <div className="sb-logo"><i className="fas fa-graduation-cap"></i></div>
          <span>Saylani MIT</span>
        </div>
        <nav className="sb-nav">
          {navItems.map((item) => (
            <button key={item.id}
              className={`sb-item ${activeTab === item.id ? "sb-active" : ""}`}
              onClick={() => goTo(item.id)}>
              <i className={`fas ${item.icon}`}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <button className="sb-logout" onClick={logout}>
          <i className="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </button>
      </aside>

      {sidebarOpen && <div className="sb-overlay" onClick={() => setSidebarOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <button className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <i className="fas fa-bars"></i>
          </button>
          <div className="topbar-right">
            <div className="notif-wrap">
              <button className="notif-btn"><i className="fas fa-bell"></i></button>
              <span className="notif-dot"></span>
            </div>
            <div className="user-pill">
              {user?.avatar
                ? <img src={`http://localhost:5000${user.avatar}`} alt="avatar" className="pill-img" />
                : <div className="pill-initials">{initials}</div>}
              <span>{user?.fullName?.split(" ")[0]}</span>
            </div>
          </div>
        </header>

        {activeTab === "overview" && (
          <div className="content">
            <div className="welcome-card">
              <div className="welcome-text">
                <h2>Good day, {user?.fullName?.split(" ")[0]}! 👋</h2>
                <p>Enrolled in <strong>{user?.course}</strong></p>
              </div>
              <div className="welcome-icon"><i className={`fas ${courseIcon}`}></i></div>
            </div>
            <div className="stats-grid">
              {stats.map((s) => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-icon" style={{ background: s.color + "18", color: s.color }}>
                    <i className={`fas ${s.icon}`}></i>
                  </div>
                  <div>
                    <div className="stat-val">{s.value}</div>
                    <div className="stat-lbl">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="section-heading">Today's Schedule</div>
            <ScheduleList items={schedule} />
          </div>
        )}

        {activeTab === "schedule" && (
          <div className="content">
            <div className="section-heading">Weekly Schedule</div>
            <ScheduleList items={schedule} />
          </div>
        )}

        {activeTab === "announcements" && (
          <div className="content">
            <div className="section-heading">Announcements & Notices</div>
            <div className="ann-list">
              {announcements.map((a, i) => (
                <div key={i} className={`ann-card ${a.urgent ? "ann-urgent" : ""}`}>
                  <div className={`ann-icon type-${a.type}`}>
                    <i className={`fas fa-${
                      a.type === "exam" ? "file-alt" :
                      a.type === "event" ? "star" :
                      a.type === "assignment" ? "tasks" : "book"}`}></i>
                  </div>
                  <div className="ann-body">
                    <h4>{a.title}</h4>
                    <div className="ann-meta">
                      <span>{a.date}</span>
                      {a.urgent && <span className="tag-urgent">Urgent</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="content">
            <div className="section-heading">My Profile</div>
            <div className="profile-card">
              <div className="profile-ava-wrap">
                {user?.avatar
                  ? <img src={`http://localhost:5000${user.avatar}`} alt="avatar" className="profile-ava" />
                  : <div className="profile-ava-placeholder">{initials}</div>}
              </div>
              <div className="profile-fields">
                {[
                  { label: "Full Name", value: user?.fullName },
                  { label: "Email", value: user?.email },
                  { label: "Course", value: user?.course },
                  { label: "Phone", value: user?.phone || "—" },
                  { label: "CNIC", value: user?.cnic || "—" },
                  { label: "Gender", value: user?.gender || "—" },
                  { label: "Address", value: user?.address || "—" },
                ].map((f) => (
                  <div className="pf-row" key={f.label}>
                    <span className="pf-label">{f.label}</span>
                    <span className="pf-value">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <LiveChat isOpen={chatOpen} onToggle={() => setChatOpen(!chatOpen)} />
    </div>
  );
}

function ScheduleList({ items }) {
  return (
    <div className="schedule-list">
      {items.map((item, i) => (
        <div key={i} className="sch-item">
          <div className="sch-time">{item.time}</div>
          <div className={`sch-dot dot-${item.status}`}></div>
          <div className="sch-info">
            <strong>{item.subject}</strong>
            <span>{item.instructor}</span>
          </div>
          <div className={`sch-badge badge-${item.status}`}>
            {item.status === "live" ? "🔴 Live" :
             item.status === "done" ? "✓ Done" : "Upcoming"}
          </div>
        </div>
      ))}
    </div>
  );
}