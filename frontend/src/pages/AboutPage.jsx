import React from 'react';
import { Server, Database, Code, ShieldCheck, ArrowRight } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <h1 className="page-title">
          System <span className="gradient-text">Architecture</span>
        </h1>
        <p className="page-subtitle">
          Full-Stack Integration Architecture: React 18 Frontend, Node.js + Express API Middleware, and MongoDB Database Persistence.
        </p>
      </div>

      <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Code style={{ color: 'var(--accent-indigo)' }} /> End-to-End Data Flow (Flow Diagram)
        </h2>

        <div style={{ background: 'var(--bg-input)', padding: '1.5rem', borderRadius: 'var(--radius-md)', fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: '1.8' }}>
          <div style={{ color: 'var(--accent-cyan)' }}>
            [React UI Form @ localhost:5173] 
          </div>
          <div style={{ paddingLeft: '2rem', color: 'var(--text-muted)' }}>
            ↓ User fills title/desc & clicks "Save Task to Database"
          </div>
          <div style={{ color: 'var(--accent-indigo)', fontWeight: 'bold' }}>
            ↓ fetch("POST /api/tasks", &#123; body: JSON.stringify(taskPayload) &#125;)
          </div>
          <div style={{ paddingLeft: '2rem', color: 'var(--text-muted)' }}>
            ↓ Express Router & Request Body Validation (Application/JSON)
          </div>
          <div style={{ color: 'var(--accent-purple)' }}>
            [Express Server @ localhost:5000 / controllers / taskController.js]
          </div>
          <div style={{ paddingLeft: '2rem', color: 'var(--text-muted)' }}>
            ↓ Task.create() Mongoose Pre-save Hooks & Validation
          </div>
          <div style={{ color: 'var(--accent-emerald)', fontWeight: 'bold' }}>
            [MongoDB Database: mongodb://127.0.0.1:27017/taskdb_p6 / tasks collection]
          </div>
          <div style={{ paddingLeft: '2rem', color: 'var(--text-muted)' }}>
            ↓ Document persisted with ObjectId & createdAt timestamp
          </div>
          <div style={{ color: 'var(--accent-amber)' }}>
            ↑ Express returns HTTP 201 Created JSON Response → React UI Toast Notification & State Refresh
          </div>
        </div>
      </div>

      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="glass-card stat-card" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
          <div className="stat-icon" style={{ background: 'rgba(6, 182, 212, 0.15)', color: 'var(--accent-cyan)' }}>
            <Code size={22} />
          </div>
          <h3 style={{ marginTop: '0.75rem' }}>React 18 Frontend</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            Built with Vite dev server (port 5173). Uses modern React hooks (<code>useState</code>, <code>useEffect</code>, <code>useCallback</code>) to handle interactive UI state, loading spinners, error alerts, and modal dialogs.
          </p>
        </div>

        <div className="glass-card stat-card" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
          <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-indigo)' }}>
            <Server size={22} />
          </div>
          <h3 style={{ marginTop: '0.75rem' }}>Express.js Backend</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            REST API server running on port 5000. Features CORS policy enabling, JSON body parser middleware, request logging, content-type verification, and centralized exception handling.
          </p>
        </div>

        <div className="glass-card stat-card" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-emerald)' }}>
            <Database size={22} />
          </div>
          <h3 style={{ marginTop: '0.75rem' }}>MongoDB Database</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            Persists task records in local MongoDB daemon database <code>taskdb_p6</code> using Mongoose ODM schema validations, ensuring data survives browser and server reloads.
          </p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldCheck style={{ color: 'var(--accent-emerald)' }} /> Tested API Endpoints Specification
        </h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
              <th style={{ padding: '0.75rem', color: 'var(--text-main)' }}>Method</th>
              <th style={{ padding: '0.75rem', color: 'var(--text-main)' }}>Endpoint</th>
              <th style={{ padding: '0.75rem', color: 'var(--text-main)' }}>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '0.75rem', color: 'var(--accent-emerald)', fontWeight: 'bold' }}>GET</td>
              <td style={{ padding: '0.75rem' }}><code>/api/tasks</code></td>
              <td style={{ padding: '0.75rem' }}>Fetch all task documents from MongoDB with optional filters</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '0.75rem', color: 'var(--accent-indigo)', fontWeight: 'bold' }}>POST</td>
              <td style={{ padding: '0.75rem' }}><code>/api/tasks</code></td>
              <td style={{ padding: '0.75rem' }}>Create a new task with Mongoose schema validation</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '0.75rem', color: 'var(--accent-amber)', fontWeight: 'bold' }}>PUT</td>
              <td style={{ padding: '0.75rem' }}><code>/api/tasks/:id</code></td>
              <td style={{ padding: '0.75rem' }}>Update task title, description, priority, or completion status</td>
            </tr>
            <tr>
              <td style={{ padding: '0.75rem', color: 'var(--accent-rose)', fontWeight: 'bold' }}>DELETE</td>
              <td style={{ padding: '0.75rem' }}><code>/api/tasks/:id</code></td>
              <td style={{ padding: '0.75rem' }}>Remove task document permanently from MongoDB</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AboutPage;
