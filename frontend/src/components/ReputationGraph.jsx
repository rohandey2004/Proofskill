import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

export default function ReputationGraph({ data = [] }) {
  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f97316']

  const mockData = [
    { date: 'Week 1', score: 10 },
    { date: 'Week 2', score: 25 },
    { date: 'Week 3', score: 35 },
    { date: 'Week 4', score: 50 }
  ]

  const skillData = [
    { name: 'Verified Skills', value: 5 },
    { name: 'Pending Skills', value: 2 },
    { name: 'Rejected', value: 1 }
  ]

  return (
    <div className="space-y-8">
      {/* Reputation Trend */}
      <div className="card">
        <h3 className="text-xl font-bold text-white mb-6">Reputation Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.length > 0 ? data : mockData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="date" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Line 
              type="monotone" 
              dataKey="score" 
              stroke="#6366f1" 
              strokeWidth={2}
              dot={{ fill: '#6366f1', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Skills Breakdown */}
      <div className="card">
        <h3 className="text-xl font-bold text-white mb-6">Skills Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={skillData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {skillData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
