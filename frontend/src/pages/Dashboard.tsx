import React, { useState, useEffect } from 'react';
import { leadsApi, conversationsApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  LeadSourceChart,
  LeadTrendChart,
  LeadStatusChart,
  AIScoreChart
} from '../components/DashboardCharts';
import {
  Users,
  UserPlus,
  CheckCircle2,
  Percent,
  Calendar,
  Plus,
  X,
  PlusCircle
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [leads, setLeads] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [source, setSource] = useState('Manual');
  const [interest, setInterest] = useState('');
  const [notes, setNotes] = useState('');
  const [budget, setBudget] = useState('');
  const [requirement, setRequirement] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      const leadsData = await leadsApi.getAll();
      setLeads(leadsData);
      
      const actData = await conversationsApi.getAllActivities();
      setActivities(actData);
    } catch (err) {
      console.error('Error fetching dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    try {
      await leadsApi.create({
        name,
        phone,
        email,
        source,
        interest,
        notes,
        budget,
        requirement,
      });
      
      // Reset form
      setName('');
      setPhone('');
      setEmail('');
      setSource('Manual');
      setInterest('');
      setNotes('');
      setBudget('');
      setRequirement('');
      
      setShowAddModal(false);
      loadData(); // Reload stats
    } catch (err: any) {
      setFormError(err.response?.data?.detail || 'Failed to create lead. Verify details.');
    } finally {
      setSubmitting(false);
    }
  };

  // 1. KPI Calculations
  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === 'New').length;
  const convertedLeads = leads.filter((l) => l.status === 'Converted').length;
  const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : '0.0';
  const activeFollowUps = leads.filter((l) => l.status === 'Follow-Up Scheduled').length;

  // 2. Chart Mappers
  // Lead Source
  const sourceCounts = leads.reduce((acc: any, lead) => {
    acc[lead.source] = (acc[lead.source] || 0) + 1;
    return acc;
  }, {});
  const sourceChartData = Object.keys(sourceCounts).map((key) => ({
    name: key,
    value: sourceCounts[key],
  }));

  // Lead Status
  const statusList = ['New', 'Contacted', 'Follow-Up Scheduled', 'Interested', 'Qualified', 'Converted', 'Lost'];
  const statusCounts = leads.reduce((acc: any, lead) => {
    acc[lead.status] = (acc[lead.status] || 0) + 1;
    return acc;
  }, {});
  const statusChartData = statusList.map((status) => ({
    name: status,
    Count: statusCounts[status] || 0,
  }));

  // AI Score Histogram Ranges: 0-20, 21-40, 41-60, 61-80, 81-100
  let scores = [0, 0, 0, 0, 0];
  leads.forEach((l) => {
    const sc = l.ai_analysis?.score || 0;
    if (sc <= 20) scores[0]++;
    else if (sc <= 40) scores[1]++;
    else if (sc <= 60) scores[2]++;
    else if (sc <= 80) scores[3]++;
    else scores[4]++;
  });
  const scoreChartData = [
    { range: '0-20 (Poor)', Leads: scores[0] },
    { range: '21-40 (Low)', Leads: scores[1] },
    { range: '41-60 (Med)', Leads: scores[2] },
    { range: '61-80 (Good)', Leads: scores[3] },
    { range: '81-100 (Hot)', Leads: scores[4] },
  ];

  // Monthly Lead Trend
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const trendCounts = leads.reduce((acc: any, lead) => {
    const monthIdx = new Date(lead.created_at).getMonth();
    const monthName = months[monthIdx];
    acc[monthName] = (acc[monthName] || 0) + 1;
    return acc;
  }, {});
  const trendChartData = months.map((m) => ({
    name: m,
    Leads: trendCounts[m] || 0,
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-t-4 border-b-4 border-primary animate-spin" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-bold tracking-widest text-primary uppercase animate-pulse">
            Loading
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">
            Welcome Back, <span className="gradient-text">{user?.name}</span>
          </h2>
          <p className="text-sm text-text-muted mt-1">
            Here is the automated AI metrics check for LeadPilot CRM today.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-primary to-[#8b5cf6] hover:from-[#a855f7] hover:to-[#6366f1] text-sm font-semibold transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/45 cursor-pointer"
        >
          <Plus className="h-5 w-5" />
          Add Lead Manually
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Total Leads */}
        <div className="p-6 rounded-2xl glass-card relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">Total Leads</p>
              <h3 className="text-3xl font-extrabold mt-2 text-white">{totalLeads}</h3>
            </div>
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Users className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* New Leads */}
        <div className="p-6 rounded-2xl glass-card relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">New Leads</p>
              <h3 className="text-3xl font-extrabold mt-2 text-[#3b82f6]">{newLeads}</h3>
            </div>
            <div className="p-3 rounded-xl bg-[#3b82f6]/10 text-[#3b82f6]">
              <UserPlus className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Converted Leads */}
        <div className="p-6 rounded-2xl glass-card relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">Converted</p>
              <h3 className="text-3xl font-extrabold mt-2 text-success">{convertedLeads}</h3>
            </div>
            <div className="p-3 rounded-xl bg-success/10 text-success">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="p-6 rounded-2xl glass-card relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">Conversion Rate</p>
              <h3 className="text-3xl font-extrabold mt-2 text-[#06b6d4]">{conversionRate}%</h3>
            </div>
            <div className="p-3 rounded-xl bg-[#06b6d4]/10 text-[#06b6d4]">
              <Percent className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Active Follow-Ups */}
        <div className="p-6 rounded-2xl glass-card relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">Follow-Ups</p>
              <h3 className="text-3xl font-extrabold mt-2 text-warning">{activeFollowUps}</h3>
            </div>
            <div className="p-3 rounded-xl bg-warning/10 text-warning">
              <Calendar className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Status Distribution */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-xl">
          <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-6">Pipeline Stage Distribution</h4>
          <LeadStatusChart data={statusChartData} />
        </div>

        {/* Lead Source */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-xl">
          <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-6">Acquisition Source Channels</h4>
          <LeadSourceChart data={sourceChartData} />
        </div>

        {/* Monthly Trend */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-xl">
          <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-6">Monthly Lead Trend Volume</h4>
          <LeadTrendChart data={trendChartData} />
        </div>

        {/* AI Scores */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-xl">
          <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-6">Gemini AI Prospect Grade Distribution</h4>
          <AIScoreChart data={scoreChartData} />
        </div>
      </div>

      {/* Bottom Layout - Activity Feeds */}
      <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-xl">
        <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-6">Real-Time Team & AI Event Stream</h4>
        <div className="space-y-4">
          {activities.length === 0 ? (
            <p className="text-sm text-text-muted text-center py-6">No recent events logged.</p>
          ) : (
            activities.slice(0, 5).map((act) => (
              <div key={act.id} className="flex items-start gap-4 p-3 rounded-lg bg-white/[0.01] border border-white/5">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0 animate-ping" />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-white">{act.action}</p>
                  <span className="text-[10px] text-text-muted block mt-1">
                    {new Date(act.created_at).toLocaleString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#161f31] p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-2 text-text-muted hover:text-white rounded-lg hover:bg-white/5 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            
            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
              <PlusCircle className="h-6 w-6 text-primary" />
              Manually Add Prospect Lead
            </h3>
            <p className="text-xs text-text-muted mb-6">
              Creating a lead manually will trigger the Gemini AI intent evaluator and update synchronized Google Sheets immediately.
            </p>

            {formError && (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-danger/10 border border-danger/20 text-danger text-xs mb-4">
                <X className="h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleAddLead} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rahul Kumar"
                  className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">Phone Number (with country code)</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+919999988888"
                  className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahul@gmail.com"
                  className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">Acquisition Source</label>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="w-full px-3 py-2 bg-[#1e273e] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary cursor-pointer"
                >
                  <option value="Manual">Manual</option>
                  <option value="Website">Website</option>
                  <option value="Google Form">Google Form</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Facebook Ads">Facebook Ads</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">Interest Stream (e.g. BTech CS)</label>
                <input
                  type="text"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  placeholder="BTech Computer Science"
                  className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">Budget / Financial Notes</label>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="1.5 Lakhs/year"
                  className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">Lead Requirement Description</label>
                <textarea
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  placeholder="Enter details of what the lead wants (e.g. 'I want details about admission placement packages and eligibility')"
                  rows={3}
                  className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary resize-none"
                />
              </div>

              <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 rounded-lg border border-white/10 hover:bg-white/5 text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-lg bg-primary hover:bg-[#8b5cf6] text-white text-sm font-semibold shadow-lg shadow-primary/25 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? 'Creating...' : 'Add Lead'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default Dashboard;
