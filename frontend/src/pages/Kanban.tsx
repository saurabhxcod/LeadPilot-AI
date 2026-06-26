import React, { useState, useEffect, useRef } from 'react';
import { leadsApi, authApi, conversationsApi, aiApi } from '../services/api';
import {
  Sparkles,
  Phone,
  Mail,
  Activity,
  BrainCircuit,
  Clock,
  Send,
  RefreshCw,
  X
} from 'lucide-react';

const COLUMNS = [
  { id: 'New', title: 'New', color: 'border-t-primary/60 bg-primary/5' },
  { id: 'Contacted', title: 'Contacted', color: 'border-t-info/60 bg-info/5' },
  { id: 'Follow-Up Scheduled', title: 'Follow-Up', color: 'border-t-warning/60 bg-warning/5' },
  { id: 'Interested', title: 'Interested', color: 'border-t-secondary/60 bg-secondary/5' },
<<<<<<< HEAD
  { id: 'Qualified', title: 'Qualified', color: 'border-t-accent/60 bg-accent/5' },
=======
  { id: 'Qualified', title: 'Qualified', color: 'border-t-purple-500/60 bg-purple-500/5' },
>>>>>>> origin/main
  { id: 'Converted', title: 'Converted', color: 'border-t-success/60 bg-success/5' },
  { id: 'Lost', title: 'Lost', color: 'border-t-danger/60 bg-danger/5' }
];

export const Kanban: React.FC = () => {
  const [leads, setLeads] = useState<any[]>([]);
  const [executives, setExecutives] = useState<any[]>([]);
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  
  // Drawer state
  const [activeTab, setActiveTab] = useState<'info' | 'ai' | 'chat' | 'history'>('info');
  const [timeline, setTimeline] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [chatMessage, setChatMessage] = useState('');
  const [followupDraft, setFollowupDraft] = useState('');
  
  // Loading indicators
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [sendingMsg, setSendingMsg] = useState(false);
  
  // Edit Form State
  const [editInterest, setEditInterest] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editBudget, setEditBudget] = useState('');
  const [editRequirement, setEditRequirement] = useState('');
  const [editAssignee, setEditAssignee] = useState<number | ''>('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  const fetchLeads = async () => {
    try {
      const data = await leadsApi.getAll();
      setLeads(data);
      
      // Update selected lead details if drawer is open
      if (selectedLead) {
        const fresh = data.find((l: any) => l.id === selectedLead.id);
        if (fresh) setSelectedLead(fresh);
      }
    } catch (err) {
      console.error('Failed to fetch leads', err);
    }
  };

  const fetchExecutives = async () => {
    try {
      const users = await authApi.getAllUsers();
      setExecutives(users);
    } catch (err) {
      console.error('Failed to load executives', err);
    }
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await Promise.all([fetchLeads(), fetchExecutives()]);
      setLoading(false);
    };
    init();
  }, []);

  // Fetch timeline details for open drawer
  useEffect(() => {
    if (selectedLead) {
      const loadTimeline = async () => {
        try {
          const convs = await conversationsApi.getTimeline(selectedLead.id);
          setTimeline(convs);
          
          const acts = await conversationsApi.getActivities(selectedLead.id);
          setActivities(acts);
        } catch (err) {
          console.error(err);
        }
      };
      
      // Initialize edit fields
      setEditInterest(selectedLead.interest || '');
      setEditNotes(selectedLead.notes || '');
      setEditBudget(selectedLead.budget || '');
      setEditRequirement(selectedLead.requirement || '');
      setEditAssignee(selectedLead.assigned_to_id || '');
      setFollowupDraft('');
      
      loadTimeline();
    }
  }, [selectedLead]);

  // Scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [timeline, activeTab]);

  // Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent, id: number) => {
    e.dataTransfer.setData('leadId', id.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetStatus: string) => {
    e.preventDefault();
    const leadIdStr = e.dataTransfer.getData('leadId');
    if (!leadIdStr) return;
    const leadId = parseInt(leadIdStr);

    // Optimistic Update
    const originalLeads = [...leads];
    setLeads(leads.map(l => l.id === leadId ? { ...l, status: targetStatus } : l));

    try {
      await leadsApi.update(leadId, { status: targetStatus });
      fetchLeads();
    } catch (err) {
      setLeads(originalLeads);
      console.error('Failed to update stage', err);
    }
  };

  // Form submit updates
  const handleSaveInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;
    try {
      const updated = await leadsApi.update(selectedLead.id, {
        interest: editInterest,
        notes: editNotes,
        budget: editBudget,
        requirement: editRequirement,
        assigned_to_id: editAssignee === '' ? null : editAssignee
      });
      setSelectedLead(updated);
      fetchLeads();
      alert('Lead details updated successfully!');
    } catch (err) {
      alert('Failed to update details');
    }
  };

  // Trigger AI analysis
  const handleAiRescore = async () => {
    if (!selectedLead) return;
    setAiLoading(true);
    try {
      await aiApi.reScore(selectedLead.id);
      await fetchLeads();
      alert('AI score recalculated successfully!');
    } catch (err) {
      alert('AI calculation failed');
    } finally {
      setAiLoading(false);
    }
  };

  const handleAiSummarize = async () => {
    if (!selectedLead) return;
    setAiLoading(true);
    try {
      await aiApi.summarize(selectedLead.id);
      await fetchLeads();
      alert('AI conversation summary generated!');
    } catch (err) {
      alert('AI summary generation failed (make sure conversation history exists)');
    } finally {
      setAiLoading(false);
    }
  };

  const handleGenerateFollowup = async () => {
    if (!selectedLead) return;
    setAiLoading(true);
    try {
      const data = await aiApi.generateFollowup(selectedLead.id);
      setFollowupDraft(data.followup_message);
    } catch (err) {
      alert('Failed to generate follow-up draft');
    } finally {
      setAiLoading(false);
    }
  };

  // Message controls
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim() || !selectedLead) return;
    setSendingMsg(true);
    try {
      await conversationsApi.sendMessage(selectedLead.id, chatMessage);
      setChatMessage('');
      // Refresh chat logs
      const convs = await conversationsApi.getTimeline(selectedLead.id);
      setTimeline(convs);
      fetchLeads();
    } catch (err) {
      alert('Failed to send WhatsApp message.');
    } finally {
      setSendingMsg(false);
    }
  };

  const handleSendFollowupDraft = async () => {
    if (!followupDraft.trim() || !selectedLead) return;
    setSendingMsg(true);
    try {
      await conversationsApi.sendMessage(selectedLead.id, followupDraft);
      setFollowupDraft('');
      const convs = await conversationsApi.getTimeline(selectedLead.id);
      setTimeline(convs);
      fetchLeads();
      alert('AI Follow-up dispatched successfully!');
    } catch (err) {
      alert('Failed to send draft.');
    } finally {
      setSendingMsg(false);
    }
  };

  // Helper colors
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success bg-success/10 border-success/20';
    if (score >= 50) return 'text-warning bg-warning/10 border-warning/20';
    return 'text-danger bg-danger/10 border-danger/20';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-danger bg-danger/10 border border-danger/20';
      case 'Medium': return 'text-warning bg-warning/10 border border-warning/20';
      default: return 'text-text-muted bg-white/5 border border-white/10';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="h-16 w-16 rounded-full border-t-4 border-b-4 border-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col overflow-hidden relative">
      {/* Board Scroll Wrapper */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden flex gap-4 pb-4 select-none">
        {COLUMNS.map((col) => {
          const columnLeads = leads.filter(l => l.status === col.id);
          return (
            <div
              key={col.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
<<<<<<< HEAD
              className="w-80 shrink-0 flex flex-col rounded-2xl border border-white/5 bg-card/20 backdrop-blur-sm overflow-hidden"
=======
              className="w-80 shrink-0 flex flex-col rounded-2xl border border-white/5 bg-[#0e1628]/40 overflow-hidden"
>>>>>>> origin/main
            >
              {/* Column Header */}
              <div className={`p-4 border-t-4 ${col.color} border-b border-white/5 flex items-center justify-between`}>
                <span className="font-bold text-sm tracking-wide">{col.title}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-text-muted font-bold">
                  {columnLeads.length}
                </span>
              </div>
              
              {/* Card List container */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {columnLeads.length === 0 ? (
                  <div className="text-center py-12 text-xs text-text-muted border-2 border-dashed border-white/5 rounded-xl">
                    Drag leads here
                  </div>
                ) : (
                  columnLeads.map((lead) => {
                    const aiScore = lead.ai_analysis?.score || 0;
                    return (
                      <div
                        key={lead.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, lead.id)}
                        onClick={() => { setSelectedLead(lead); setActiveTab('info'); }}
<<<<<<< HEAD
                        className="p-4 rounded-xl bg-card/90 border border-white/5 hover:border-primary/40 transition-all duration-300 shadow-md hover:shadow-[0_0_15px_-3px_rgba(218,164,100,0.12)] cursor-grab active:cursor-grabbing hover:translate-y-[-2px] relative overflow-hidden"
                      >
                        {/* Priority visual strip */}
                        <div className={`absolute top-0 left-0 right-0 h-1 ${
                          lead.priority === 'High' ? 'bg-danger' : lead.priority === 'Medium' ? 'bg-warning' : 'bg-text-muted/30'
                        }`} />
                        
                        <div className="flex justify-between items-start mb-2 mt-1">
=======
                        className="p-4 rounded-xl bg-[#161f31]/90 border border-white/5 hover:border-primary/45 transition-all shadow-md cursor-grab active:cursor-grabbing hover:translate-y-[-1px]"
                      >
                        <div className="flex justify-between items-start mb-2">
>>>>>>> origin/main
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getPriorityColor(lead.priority)}`}>
                            {lead.priority}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 border rounded-full ${getScoreColor(aiScore)}`}>
                            AI: {aiScore}
                          </span>
                        </div>
                        <h5 className="font-bold text-sm text-white truncate">{lead.name}</h5>
                        <p className="text-[10px] text-text-muted mt-1 leading-normal truncate">{lead.interest || 'No stream'}</p>
                        {lead.requirement && (
                          <p className="text-[11px] text-text-muted mt-2 line-clamp-2 leading-relaxed bg-black/10 p-2 rounded">
                            "{lead.requirement}"
                          </p>
                        )}
                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5 text-[10px] text-text-muted">
                          <span>{lead.source}</span>
                          <span className="font-semibold text-white/60">
                            {lead.assigned_executive ? lead.assigned_executive.name : 'Unassigned'}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Drawer (Lead Detail Center) */}
      {selectedLead && (
<<<<<<< HEAD
        <div className="absolute top-0 right-0 w-[30rem] h-full bg-card border-l border-white/10 shadow-2xl flex flex-col z-30 animate-in slide-in-from-right duration-300">
=======
        <div className="absolute top-0 right-0 w-[30rem] h-full bg-[#111827] border-l border-white/10 shadow-2xl flex flex-col z-30 animate-in slide-in-from-right duration-300">
>>>>>>> origin/main
          {/* Drawer Header */}
          <div className="p-6 border-b border-white/5 flex items-start justify-between bg-black/10">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold">{selectedLead.name}</h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 border rounded-full ${getScoreColor(selectedLead.ai_analysis?.score || 0)}`}>
                  AI Score: {selectedLead.ai_analysis?.score || 0}
                </span>
              </div>
              <p className="text-xs text-text-muted mt-1 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                Pipeline status: <span className="text-white font-medium">{selectedLead.status}</span>
              </p>
            </div>
            <button
              onClick={() => setSelectedLead(null)}
              className="p-2 text-text-muted hover:text-white rounded-lg hover:bg-white/5 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Tabs */}
          <div className="flex border-b border-white/5 bg-black/10 px-2 text-xs">
            <button
              onClick={() => setActiveTab('info')}
              className={`flex-1 py-3 text-center font-bold tracking-wide border-b-2 cursor-pointer ${
                activeTab === 'info' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-white'
              }`}
            >
              Basic Info
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-3 text-center font-bold tracking-wide border-b-2 cursor-pointer ${
                activeTab === 'ai' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-white'
              }`}
            >
              AI Analysis
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-3 text-center font-bold tracking-wide border-b-2 cursor-pointer ${
                activeTab === 'chat' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-white'
              }`}
            >
              WhatsApp
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-3 text-center font-bold tracking-wide border-b-2 cursor-pointer ${
                activeTab === 'history' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-white'
              }`}
            >
              Logs
            </button>
          </div>

          {/* Drawer Content Panel */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* TAB 1: Info Form */}
            {activeTab === 'info' && (
              <form onSubmit={handleSaveInfo} className="space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-4 bg-white/[0.01] p-4 rounded-xl border border-white/5 mb-4">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-xs select-all text-white font-medium">{selectedLead.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 overflow-hidden">
                    <Mail className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-xs select-all truncate text-white font-medium" title={selectedLead.email}>{selectedLead.email}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">Assigned Owner</label>
                  <select
                    value={editAssignee}
                    onChange={(e) => setEditAssignee(e.target.value === '' ? '' : parseInt(e.target.value))}
<<<<<<< HEAD
                    className="w-full px-3 py-2 bg-[#131a29] border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-primary cursor-pointer"
=======
                    className="w-full px-3 py-2 bg-[#1e273e] border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-primary cursor-pointer"
>>>>>>> origin/main
                  >
                    <option value="">Unassigned</option>
                    {executives.map((exec) => (
                      <option key={exec.id} value={exec.id}>{exec.name} ({exec.role})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">Interest Target</label>
                  <input
                    type="text"
                    value={editInterest}
                    onChange={(e) => setEditInterest(e.target.value)}
                    className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">Financial/Budget Range</label>
                  <input
                    type="text"
                    value={editBudget}
                    onChange={(e) => setEditBudget(e.target.value)}
                    className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">Requirement Details</label>
                  <textarea
                    value={editRequirement}
                    onChange={(e) => setEditRequirement(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white text-xs focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">Notes/Conversation Summaries</label>
                  <textarea
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white text-xs focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-primary hover:bg-[#8b5cf6] text-white font-semibold rounded-lg text-xs transition-all shadow-md shadow-primary/25 cursor-pointer"
                >
                  Save Lead Profile
                </button>
              </form>
            )}

            {/* TAB 2: AI Analysis */}
            {activeTab === 'ai' && (
              <div className="space-y-6 text-xs leading-relaxed">
                {/* Score bar */}
                <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm flex items-center gap-1.5">
                      <BrainCircuit className="h-4 w-4 text-primary" />
                      Gemini Convert probability
                    </span>
                    <span className={`font-bold px-2 py-0.5 rounded border ${getScoreColor(selectedLead.ai_analysis?.score || 0)}`}>
                      {selectedLead.ai_analysis?.score || 0}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        (selectedLead.ai_analysis?.score || 0) >= 80 ? 'bg-success' : (selectedLead.ai_analysis?.score || 0) >= 50 ? 'bg-warning' : 'bg-danger'
                      }`}
                      style={{ width: `${selectedLead.ai_analysis?.score || 0}%` }}
                    />
                  </div>
                </div>

                {/* Sentiment */}
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/[0.01] border border-white/5">
                  <span className="font-bold text-text-muted uppercase tracking-wider">Prospect Sentiment Status</span>
                  <span className={`status-badge ${
                    selectedLead.ai_analysis?.sentiment === 'Positive'
                      ? 'bg-success/15 text-success border border-success/20'
                      : selectedLead.ai_analysis?.sentiment === 'Negative'
                      ? 'bg-danger/15 text-danger border border-danger/20'
                      : 'bg-white/5 text-text-muted border border-white/10'
                  }`}>
                    {selectedLead.ai_analysis?.sentiment || 'Neutral'}
                  </span>
                </div>

                {/* Summary */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">Gemini Evaluation Summary</label>
                  <p className="bg-white/[0.01] border border-white/5 p-3 rounded-lg leading-relaxed text-white">
                    {selectedLead.ai_analysis?.summary || 'No AI summary logged yet. Add messages to analyze.'}
                  </p>
                </div>

                {/* Recommendations */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">Recommended Strategy Action</label>
                  <p className="bg-white/[0.01] border border-white/5 p-3 rounded-lg leading-relaxed text-white">
                    {selectedLead.ai_analysis?.recommendations || 'No AI recommendations generated yet.'}
                  </p>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
                  <button
                    onClick={handleAiRescore}
                    disabled={aiLoading}
                    className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-white/10 hover:border-primary text-xs font-semibold hover:text-primary transition-all disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw className={`h-4.5 w-4.5 ${aiLoading ? 'animate-spin' : ''}`} />
                    Re-Score Intent
                  </button>
                  <button
                    onClick={handleAiSummarize}
                    disabled={aiLoading}
                    className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-white/10 hover:border-primary text-xs font-semibold hover:text-primary transition-all disabled:opacity-50 cursor-pointer"
                  >
                    <BrainCircuit className="h-4.5 w-4.5" />
                    AI Summarize
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: WhatsApp Live Chat */}
            {activeTab === 'chat' && (
              <div className="h-[28rem] flex flex-col justify-between">
                {/* Scrollable Conversation feed */}
                <div className="flex-1 overflow-y-auto space-y-3 pb-4 pr-1">
                  {timeline.length === 0 ? (
                    <div className="text-center py-12 text-xs text-text-muted">
                      No WhatsApp history logged yet.
                    </div>
                  ) : (
                    timeline.map((msg) => {
                      const isLead = msg.sender === 'Lead';
                      const isSystem = msg.sender === 'System';
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col max-w-[80%] ${
                            isLead ? 'mr-auto' : 'ml-auto'
                          }`}
                        >
                          <div
                            className={`p-3 rounded-2xl text-xs leading-relaxed ${
                              isSystem
                                ? 'bg-white/5 text-text-muted italic border border-dashed border-white/10 rounded-lg text-center mx-auto max-w-[90%]'
                                : isLead
                                ? 'bg-white/5 text-white border border-white/5 rounded-bl-sm'
                                : 'bg-primary/20 text-white border border-primary/20 rounded-br-sm'
                            }`}
                          >
                            <p>{msg.message}</p>
                          </div>
                          <span className={`text-[9px] text-text-muted mt-1 px-1 flex items-center gap-1 ${isLead ? 'justify-start' : 'justify-end'}`}>
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            {!isLead && !isSystem && `• ${msg.status}`}
                          </span>
                        </div>
                      );
                    })
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* AI Follow-up Suggester Block */}
                <div className="border-t border-white/5 pt-4 mb-4">
                  {!followupDraft ? (
                    <button
                      onClick={handleGenerateFollowup}
                      disabled={aiLoading}
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/45 text-xs font-semibold text-primary transition-all cursor-pointer"
                    >
                      <BrainCircuit className="h-4.5 w-4.5" />
                      Generate AI Follow-up Message
                    </button>
                  ) : (
<<<<<<< HEAD
                    <div className="bg-card p-3 rounded-xl border border-primary/20 text-xs">
=======
                    <div className="bg-[#1e273e] p-3 rounded-xl border border-primary/20 text-xs">
>>>>>>> origin/main
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-primary flex items-center gap-1">
                          <Sparkles className="h-3.5 w-3.5" />
                          Gemini Recommendation Draft
                        </span>
                        <button
                          onClick={() => setFollowupDraft('')}
                          className="text-[10px] text-text-muted hover:text-white"
                        >
                          Clear
                        </button>
                      </div>
                      <textarea
                        value={followupDraft}
                        onChange={(e) => setFollowupDraft(e.target.value)}
                        rows={3}
                        className="w-full bg-black/20 p-2 rounded text-xs border border-white/5 text-white focus:outline-none resize-none leading-relaxed"
                      />
                      <button
                        onClick={handleSendFollowupDraft}
                        disabled={sendingMsg}
<<<<<<< HEAD
                        className="w-full mt-2 py-2 bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-accent text-text-dark font-bold rounded-lg text-[10px] uppercase tracking-wider shadow shadow-primary/25 cursor-pointer"
=======
                        className="w-full mt-2 py-2 bg-gradient-to-r from-primary to-[#8b5cf6] text-white font-semibold rounded-lg text-[10px] uppercase tracking-wider shadow shadow-primary/25 cursor-pointer"
>>>>>>> origin/main
                      >
                        Approve & Send via WhatsApp
                      </button>
                    </div>
                  )}
                </div>

                {/* Standard Message Form */}
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Type WhatsApp message..."
                    className="flex-1 px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    disabled={sendingMsg || !chatMessage.trim()}
                    className="p-2.5 rounded-lg bg-primary hover:bg-[#8b5cf6] text-white transition-all disabled:opacity-50 shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            )}

            {/* TAB 4: Activity Log */}
            {activeTab === 'history' && (
              <div className="space-y-4">
                {activities.length === 0 ? (
                  <p className="text-xs text-text-muted text-center py-6">No activity logs recorded yet.</p>
                ) : (
                  activities.map((act) => (
                    <div
                      key={act.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.01] border border-white/5 text-xs"
                    >
                      <Activity className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-white">{act.action}</p>
                        <span className="text-[10px] text-text-muted mt-1 block">
                          {new Date(act.created_at).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
export default Kanban;
