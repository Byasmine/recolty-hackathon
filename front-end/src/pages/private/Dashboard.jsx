import {
    CloudSun, FileDown, TrendingUp, TrendingDown,
    Map, DollarSign, Calendar, MoreHorizontal, CheckCircle2, Circle
} from 'lucide-react';
import {
    PieChart, Pie, Cell, ResponsiveContainer,
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip
} from 'recharts';
import { useTranslation } from 'react-i18next';

// Mock Data
const yieldData = [
    { name: 'Jan', yield: 250 },
    { name: 'Feb', yield: 220 },
    { name: 'Mar', yield: 330 },
    { name: 'Apr', yield: 260 },
    { name: 'May', yield: 350 }, // Peak
    { name: 'Jun', yield: 200 },
    { name: 'Jul', yield: 150 },
    { name: 'Aug', yield: 240 },
    { name: 'Sep', yield: 320 },
];

const productionData = [
    { name: 'Wheat', value: 40, color: '#0ea5e9' }, // Blue
    { name: 'Corn', value: 30, color: '#a855f7' },  // Purple
    { name: 'Rice', value: 20, color: '#22c55e' },  // Green
];

const tasks = [
    { id: 1, name: 'Apply Fertilizer to Corn', assigned: 'Jane Smith', date: '29-Aug-24', status: 'Pending' },
    { id: 2, name: 'Harvest Wheat', assigned: 'Tom Richards', date: '02-Sep-24', status: 'In Progress' },
];

export default function Dashboard() {
    const { t } = useTranslation();
    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">{t('dashboard.greeting')}</h1>
                    <p className="text-slate-500">{t('dashboard.subtitle')}</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="btn-secondary">
                        <Calendar size={18} />
                        This Month
                    </button>
                    <button className="btn-primary">
                        Export <FileDown size={18} />
                    </button>
                </div>
            </div>

            {/* Top Grid: Weather & KPIs */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Weather Widget */}
                <div className="card-widget col-span-1 lg:col-span-1 border-t-4 border-t-yellow-400">
                    <div className="flex justify-between items-start mb-6">
                        <div className="bg-brand text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                            <Map size={14} /> Chicago
                        </div>
                        <div className="bg-slate-100 rounded-full p-1 flex mt-1">
                            <button className="w-8 h-6 bg-brand text-white rounded-full text-xs font-semibold shadow-sm">C</button>
                            <button className="w-8 h-6 text-slate-500 rounded-full text-xs font-semibold">F</button>
                        </div>
                    </div>
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">Monday</h2>
                            <p className="text-slate-500 text-sm mb-4">27 Aug, 2024</p>
                            <div className="text-4xl font-extrabold text-slate-800 tracking-tighter">24° C</div>
                            <p className="text-slate-500 text-sm mt-1">High:27 Low: 10</p>
                        </div>
                        <div className="text-center">
                            <CloudSun size={80} className="text-yellow-400 opacity-90 mx-auto" strokeWidth={1} />
                            <p className="font-semibold text-slate-800 mt-2">Cloudy</p>
                            <p className="text-slate-500 text-xs">Feels Like 26</p>
                        </div>
                    </div>
                </div>

                {/* Production Overview */}
                <div className="card-widget col-span-1 lg:col-span-1 flex flex-col items-center">
                    <div className="w-full flex justify-between items-center mb-2">
                        <h3 className="font-bold text-slate-800">{t('dashboard.production')}</h3>
                        <button className="text-xs border border-slate-200 px-3 py-1 rounded-lg text-slate-600 bg-slate-50">Yearly</button>
                    </div>
                    <div className="h-40 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={productionData}
                                    cx="50%"
                                    cy="100%"
                                    startAngle={180}
                                    endAngle={0}
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={2}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {productionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-center">
                            <h4 className="text-2xl font-bold text-slate-800">1,000 tons</h4>
                            <p className="text-xs text-slate-500">Total Production</p>
                        </div>
                    </div>
                    <div className="flex justify-center gap-4 mt-6 text-xs text-slate-600 font-medium w-full border-t border-slate-100 pt-4">
                        {productionData.map(item => (
                            <div key={item.name} className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                                {item.name}: {item.value}%
                            </div>
                        ))}
                    </div>
                </div>

                {/* Stats Column */}
                <div className="col-span-1 lg:col-span-1 flex flex-col gap-6">
                    <div className="card-widget flex-1 flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute right-4 top-4 bg-green-50 text-green-500 p-2 rounded-xl">
                            <GlobeIcon />
                        </div>
                        <h3 className="text-slate-500 font-medium mb-1 flex items-center gap-1">{t('dashboard.land_area')}</h3>
                        <div className="text-3xl font-extrabold text-slate-800 tracking-tight">1,200 acres</div>
                        <p className="text-brand text-sm font-medium mt-2 flex items-center gap-1">
                            <TrendingUp size={16} /> +5.08% from last month
                        </p>
                    </div>

                    <div className="card-widget flex-1 flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute right-4 top-4 bg-purple-50 text-purple-500 p-2 rounded-xl">
                            <DollarSign size={24} />
                        </div>
                        <h3 className="text-slate-500 font-medium mb-1">{t('dashboard.revenue')}</h3>
                        <div className="text-3xl font-extrabold text-slate-800 tracking-tight">$50,000</div>
                        <p className="text-red-500 text-sm font-medium mt-2 flex items-center gap-1">
                            <TrendingDown size={16} /> -12.48% from last month
                        </p>
                    </div>
                </div>
            </div>

            {/* Middle Grid: Yield Chart & Farm Image */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Chart */}
                <div className="card-widget col-span-1 lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-800">{t('dashboard.yield_analysis')}</h3>
                        <div className="flex gap-2">
                            <select className="border border-slate-200 rounded-lg px-3 py-1 text-sm bg-slate-50 outline-none">
                                <option>Corn</option>
                                <option>Wheat</option>
                            </select>
                            <select className="border border-slate-200 rounded-lg px-3 py-1 text-sm bg-slate-50 outline-none">
                                <option>2024</option>
                                <option>2023</option>
                            </select>
                        </div>
                    </div>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={yieldData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                                <RechartsTooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ stroke: '#22c55e', strokeWidth: 1, strokeDasharray: '4 4' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="yield"
                                    stroke="#22c55e"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: '#fff', stroke: '#22c55e', strokeWidth: 2 }}
                                    activeDot={{ r: 6, fill: '#22c55e', stroke: '#fff', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Farm Action Card */}
                <div className="card-widget col-span-1 lg:col-span-1 p-0 overflow-hidden flex flex-col">
                    <div className="h-40 w-full bg-slate-200 relative">
                        <img
                            src="https://images.unsplash.com/photo-1595841696677-6489ff3f8c0b?q=80&w=2674&auto=format&fit=crop"
                            alt="Corn Field"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-slate-800 text-lg">Corn Field</h3>
                            <button className="text-sm font-medium text-brand hover:underline flex items-center">
                                More Details &gt;
                            </button>
                        </div>
                        <div className="flex gap-4">
                            <div className="border border-slate-200 rounded-xl p-3 flex-1">
                                <p className="text-xs text-slate-500 mb-1">Crop Health</p>
                                <p className="font-semibold text-slate-800">Good</p>
                            </div>
                            <div className="border border-slate-200 rounded-xl p-3 flex-1">
                                <p className="text-xs text-slate-500 mb-1">Harvest Time</p>
                                <p className="font-semibold text-slate-800">6 month</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Grid: Task Management & Harvest Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Task Management */}
                <div className="card-widget col-span-1 lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-800 text-lg">{t('dashboard.tasks')}</h3>
                        <div className="flex gap-3">
                            <button className="btn-primary py-1.5 px-4 text-sm scale-95 origin-right">Add New Task +</button>
                            <button className="border border-slate-200 rounded-xl px-4 text-sm font-medium hover:bg-slate-50">View All &gt;</button>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead>
                                <tr className="border-b border-slate-100 text-slate-400 font-medium">
                                    <th className="pb-3 px-2">Task Name</th>
                                    <th className="pb-3 px-2">Assigned To</th>
                                    <th className="pb-3 px-2">Due Date</th>
                                    <th className="pb-3 px-2">Status</th>
                                    <th className="pb-3 px-2 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {tasks.map(task => (
                                    <tr key={task.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="py-4 px-2 font-medium text-slate-800">{task.name}</td>
                                        <td className="py-4 px-2">{task.assigned}</td>
                                        <td className="py-4 px-2">{task.date}</td>
                                        <td className="py-4 px-2">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${task.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                                                }`}>
                                                {task.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-2 text-right text-slate-400 hover:text-slate-600 cursor-pointer">
                                            <MoreHorizontal size={18} className="ml-auto" />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Harvest Summary */}
                <div className="card-widget col-span-1 lg:col-span-1">
                    <h3 className="font-bold text-slate-800 text-lg mb-6">Vegetable Harvest Summary</h3>
                    <ul className="space-y-5">
                        <li className="flex justify-between items-center pb-4 border-b border-slate-100">
                            <div className="flex items-center gap-3">
                                <div className="bg-red-50 p-2 rounded-xl text-red-500">
                                    <Circle size={20} fill="currentColor" stroke="none" />
                                </div>
                                <span className="font-medium text-slate-800">Tomatoes</span>
                            </div>
                            <span className="font-semibold text-slate-700">150 tons</span>
                        </li>
                        <li className="flex justify-between items-center pb-4 border-b border-slate-100">
                            <div className="flex items-center gap-3">
                                <div className="bg-orange-50 p-2 rounded-xl text-orange-500">
                                    <Circle size={20} fill="currentColor" stroke="none" />
                                </div>
                                <span className="font-medium text-slate-800">Carrots</span>
                            </div>
                            <span className="font-semibold text-slate-700">120 tons</span>
                        </li>
                        <li className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="bg-yellow-50 p-2 rounded-xl text-yellow-500">
                                    <Circle size={20} fill="currentColor" stroke="none" />
                                </div>
                                <span className="font-medium text-slate-800">Corn</span>
                            </div>
                            <span className="font-semibold text-slate-700">200 tons</span>
                        </li>
                    </ul>
                </div>

            </div>

        </div>
    );
}

function GlobeIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
            <path d="M2 12h20"></path>
        </svg>
    );
}
