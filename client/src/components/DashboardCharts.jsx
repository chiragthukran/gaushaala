import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const DashboardCharts = ({ cows }) => {
    // Calculate Health Status Data
    const healthData = [
        { name: 'Healthy', value: cows.filter(c => c.healthStatus === 'Healthy').length, color: '#10B981' },
        { name: 'Sick', value: cows.filter(c => c.healthStatus === 'Sick').length, color: '#EF4444' },
        { name: 'Recovering', value: cows.filter(c => c.healthStatus === 'Recovering').length, color: '#F59E0B' },
    ].filter(d => d.value > 0);

    // Calculate Age Distribution
    const ageGroups = { '0-2': 0, '3-5': 0, '6-8': 0, '9+': 0 };
    cows.forEach(c => {
        if (c.age <= 2) ageGroups['0-2']++;
        else if (c.age <= 5) ageGroups['3-5']++;
        else if (c.age <= 8) ageGroups['6-8']++;
        else ageGroups['9+']++;
    });

    const ageData = Object.keys(ageGroups).map(key => ({
        name: key,
        count: ageGroups[key]
    }));

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-dark mb-4">Health Status Distribution</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={healthData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {healthData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-dark mb-4">Age Demographics</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ageData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip cursor={{ fill: '#F3F4F6' }} />
                            <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default DashboardCharts;
