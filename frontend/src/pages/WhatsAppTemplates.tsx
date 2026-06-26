import React, { useState, useEffect } from 'react';
import { leadsApi, whatsappApi } from '../services/api';
import {
  MessageSquare,
<<<<<<< HEAD
  Smartphone,
  Wifi,
  WifiOff,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Zap,
} from 'lucide-react';

interface Template {
  name: string;
  title: string;
  body?: string;
  status?: string;
  language?: string;
  category?: string;
}

export const WhatsAppTemplates: React.FC = () => {
  const [leads, setLeads] = useState<any[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [waStatus, setWaStatus] = useState<any>(null);
  const [selectedLeadId, setSelectedLeadId] = useState<number | ''>('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [loadingTemplates, setLoadingTemplates] = useState(true);

  // Simulator State
  const [simPhone, setSimPhone] = useState('');
  const [simMessage, setSimMessage] = useState('');

  // Statuses
  const [sendingTemplate, setSendingTemplate] = useState(false);
  const [simulatingIncoming, setSimulatingIncoming] = useState(false);
  const [logs, setLogs] = useState<{ type: 'success' | 'error' | 'info'; text: string; time: string }[]>([]);

  const addLog = (text: string, type: 'success' | 'error' | 'info' = 'info') => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [{ type, text, time }, ...prev].slice(0, 20));
  };

  useEffect(() => {
    const init = async () => {
      try {
        // Fetch leads
        const leadsData = await leadsApi.getAll();
        setLeads(leadsData);
        if (leadsData.length > 0) {
          setSelectedLeadId(leadsData[0].id);
          setSimPhone(leadsData[0].phone || '');
        }
      } catch (err) {
        console.error('Failed to load leads', err);
      }

      try {
        // Fetch live templates from Meta
        const [tmplData, statusData] = await Promise.all([
          whatsappApi.getTemplates(),
          whatsappApi.getStatus(),
        ]);
        setTemplates(tmplData);
        setWaStatus(statusData);
        if (tmplData.length > 0) setSelectedTemplate(tmplData[0].name);
      } catch (err) {
        console.error('Failed to load WhatsApp templates', err);
      } finally {
        setLoadingTemplates(false);
      }
    };
    init();
=======
  Smartphone
} from 'lucide-react';

const APPROVED_TEMPLATES = [
  {
    name: 'introduction_welcome',
    title: 'Welcome Introduction',
    body: 'Hi [Name], thank you for reaching out to us. We received your request. Would you be free for a quick call today to discuss your requirements? - LeadPilot Team'
  },
  {
    name: 'pricing_details_sheet',
    title: 'Pricing & Cost Details',
    body: 'Hi [Name], here is our brochure and pricing schedule for our programs. Let us know if you would like to schedule a call with our finance advisor. - LeadPilot Team'
  },
  {
    name: 'placement_statistics_stats',
    title: 'Placement Records & Statistics',
    body: 'Hi [Name], you can find our placement records for last year attached here. 95% placement rate with top corporate partners. Would you like to connect? - LeadPilot Team'
  }
];

export const WhatsAppTemplates: React.FC = () => {
  const [leads, setLeads] = useState<any[]>([]);
  const [selectedLeadId, setSelectedLeadId] = useState<number | ''>('');
  const [selectedTemplate, setSelectedTemplate] = useState(APPROVED_TEMPLATES[0].name);
  
  // Simulator State
  const [simPhone, setSimPhone] = useState('');
  const [simMessage, setSimMessage] = useState('');
  
  // Statuses
  const [sendingTemplate, setSendingTemplate] = useState(false);
  const [simulatingIncoming, setSimulatingIncoming] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const data = await leadsApi.getAll();
        setLeads(data);
        if (data.length > 0) {
          setSelectedLeadId(data[0].id);
          setSimPhone(data[0].phone);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchLeads();
>>>>>>> origin/main
  }, []);

  const handleLeadChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedLeadId(val === '' ? '' : parseInt(val));
<<<<<<< HEAD
    const lead = leads.find((l) => l.id === parseInt(val));
    if (lead) setSimPhone(lead.phone || '');
=======
    
    // Auto fill phone in simulation panel
    const lead = leads.find((l) => l.id === parseInt(val));
    if (lead) {
      setSimPhone(lead.phone);
    }
>>>>>>> origin/main
  };

  const handleSendTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
<<<<<<< HEAD
    if (selectedLeadId === '' || !selectedTemplate) return;
    setSendingTemplate(true);
    try {
      const result = await whatsappApi.sendTemplate(selectedLeadId, selectedTemplate);
      const leadName = leads.find((l) => l.id === selectedLeadId)?.name || 'Lead';
      addLog(
        `Template '${selectedTemplate}' sent to ${leadName}. Msg ID: ${result.message_id || 'N/A'}`,
        'success'
      );
    } catch (err: any) {
      const msg = err.response?.data?.detail || 'Failed to dispatch template.';
      addLog(`Send failed: ${msg}`, 'error');
=======
    if (selectedLeadId === '') return;
    setSendingTemplate(true);
    try {
      const result = await whatsappApi.sendTemplate(selectedLeadId, selectedTemplate);
      const leadName = leads.find(l => l.id === selectedLeadId)?.name || 'Lead';
      
      const logMsg = `[Template Sent] Sent template '${selectedTemplate}' to ${leadName}. (Msg ID: ${result.message_id || 'simulated'})`;
      setLogs((prev) => [logMsg, ...prev]);
      alert('Template sent successfully!');
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to dispatch template.');
>>>>>>> origin/main
    } finally {
      setSendingTemplate(false);
    }
  };

  const handleSimulateIncoming = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simPhone || !simMessage.trim()) return;
    setSimulatingIncoming(true);
    try {
      const result = await whatsappApi.simulateIncoming(simPhone, simMessage);
<<<<<<< HEAD
      addLog(
        `Incoming from ${result.lead}: "${simMessage.substring(0, 50)}..." — Sentiment: ${result.sentiment}`,
        'success'
      );
      setSimMessage('');
    } catch (err: any) {
      const msg = err.response?.data?.detail || 'Simulation error. Check phone number.';
      addLog(`Simulation failed: ${msg}`, 'error');
=======
      const logMsg = `[Simulated Reply Received] Incoming msg from ${result.lead}: "${simMessage}" (AI Sentiment: ${result.sentiment})`;
      setLogs((prev) => [logMsg, ...prev]);
      setSimMessage('');
      alert(`Simulation completed! Detected Sentiment: ${result.sentiment}`);
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Simulation target error. Check phone number format.');
>>>>>>> origin/main
    } finally {
      setSimulatingIncoming(false);
    }
  };

<<<<<<< HEAD
  const refreshTemplates = async () => {
    setLoadingTemplates(true);
    try {
      const tmplData = await whatsappApi.getTemplates();
      setTemplates(tmplData);
      if (tmplData.length > 0 && !selectedTemplate) setSelectedTemplate(tmplData[0].name);
      addLog('Templates refreshed from Meta Business Account.', 'info');
    } catch {
      addLog('Failed to refresh templates.', 'error');
    } finally {
      setLoadingTemplates(false);
    }
  };

  const activeTemplate = templates.find((t) => t.name === selectedTemplate);
  const selectedLead = leads.find((l) => l.id === selectedLeadId);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">

      {/* Connection Status Banner */}
      <div
        className="flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300"
        style={{
          background: waStatus?.connected
            ? 'linear-gradient(135deg, rgba(34,197,94,0.08) 0%, rgba(34,197,94,0.02) 100%)'
            : 'linear-gradient(135deg, rgba(218,164,100,0.08) 0%, rgba(218,164,100,0.02) 100%)',
          border: `1px solid ${waStatus?.connected ? 'rgba(34,197,94,0.15)' : 'rgba(218,164,100,0.15)'}`,
        }}
      >
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${waStatus?.connected ? 'bg-green-500/10 text-green-400' : 'bg-primary/10 text-primary'}`}>
            {waStatus?.connected ? (
              <Wifi size={16} />
            ) : (
              <WifiOff size={16} />
            )}
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight" style={{ color: waStatus?.connected ? '#4ADE80' : 'var(--primary)' }}>
              WhatsApp Cloud API — {waStatus?.connected ? 'Live Mode Active' : 'Simulation Mode'}
            </p>
            <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.45)' }}>
              {waStatus?.connected
                ? `Phone ID: ${waStatus.phone_id} · API ${waStatus.api_version}`
                : 'Configure WHATSAPP_PHONE_NUMBER_ID and WHATSAPP_ACCESS_TOKEN to go live'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {waStatus?.connected ? (
            <span className="badge badge-green font-bold">
              ● Live
            </span>
          ) : (
            <span className="badge badge-amber font-bold">
              ● Simulation
            </span>
          )}
          <span className="badge badge-slate font-bold">
            Meta v20.0
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Panel 1: Template Dispatcher */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-xl flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Smartphone size={17} style={{ color: 'var(--primary)' }} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Template Dispatcher</h3>
                <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.40)' }}>
                  {templates.length} approved template{templates.length !== 1 ? 's' : ''} loaded
                </p>
              </div>
            </div>
            <button
              onClick={refreshTemplates}
              disabled={loadingTemplates}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.50)' }}
              title="Refresh templates from Meta"
            >
              <RefreshCw size={14} className={loadingTemplates ? 'animate-spin' : ''} />
            </button>
          </div>

          <form onSubmit={handleSendTemplate} className="space-y-4">
            {/* Lead Selector */}
            <div>
              <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">
                Recipient Lead
              </label>
              <select
                value={selectedLeadId}
                onChange={handleLeadChange}
                className="w-full px-3 py-2.5 bg-[#131a29] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary/50 cursor-pointer"
              >
                {leads.length === 0 ? (
                  <option value="">No leads in CRM yet</option>
                ) : (
                  leads.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} — {l.phone}
                    </option>
                  ))
                )}
              </select>
            </div>

            {/* Template Selector */}
            <div>
              <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">
                Template
              </label>
              {loadingTemplates ? (
                <div className="space-y-2">
                  {[1, 2].map((n) => (
                    <div key={n} className="h-16 rounded-xl skeleton" />
                  ))}
                </div>
              ) : templates.length === 0 ? (
                <p className="text-xs text-text-muted p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                  No approved templates found. Create templates in Meta Business Manager.
                </p>
              ) : (
                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {templates.map((tpl) => (
                    <label
                      key={tpl.name}
                      onClick={() => setSelectedTemplate(tpl.name)}
                      className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 flex items-start gap-3 transform hover:translate-y-[-1px] ${
                        selectedTemplate === tpl.name
                          ? 'border-primary/80 bg-primary/10 shadow-lg shadow-primary/5'
                          : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full border-2 shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                          selectedTemplate === tpl.name ? 'border-primary bg-primary/20' : 'border-white/20'
                        }`}
                      >
                        {selectedTemplate === tpl.name && (
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-[12px] text-white truncate">{tpl.title}</p>
                        {tpl.body && (
                          <p className="text-[10px] mt-1 leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
                            {tpl.body.substring(0, 80)}{tpl.body.length > 80 ? '…' : ''}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mt-2">
                          <span className="badge badge-green text-[9px] px-2 py-0.5 font-bold">
                            {tpl.status || 'APPROVED'}
                          </span>
                          {tpl.category && (
                            <span className="badge badge-slate text-[9px] px-2 py-0.5 font-bold">
                              {tpl.category}
                            </span>
                          )}
                        </div>
=======
  const activeTemplateBody = APPROVED_TEMPLATES.find(t => t.name === selectedTemplate)?.body || '';

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Panel 1: Template Sender */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2 text-white">
              <Smartphone className="h-5 w-5 text-primary" />
              Meta Approved Template Dispatcher
            </h3>
            <p className="text-xs text-text-muted mb-6">
              Official WhatsApp policy restricts first contact to pre-approved templates. Select a recipient and dispatch.
            </p>

            <form onSubmit={handleSendTemplate} className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">Select Recipient Lead</label>
                <select
                  value={selectedLeadId}
                  onChange={handleLeadChange}
                  className="w-full px-3 py-2.5 bg-[#1e273e] border border-white/10 rounded-lg text-white focus:outline-none cursor-pointer"
                >
                  {leads.length === 0 ? (
                    <option value="">No leads in CRM</option>
                  ) : (
                    leads.map((l) => (
                      <option key={l.id} value={l.id}>{l.name} ({l.phone})</option>
                    ))
                  )}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">Select Template Type</label>
                <div className="grid grid-cols-1 gap-2">
                  {APPROVED_TEMPLATES.map((tpl) => (
                    <label
                      key={tpl.name}
                      onClick={() => setSelectedTemplate(tpl.name)}
                      className={`p-3 rounded-lg border text-left cursor-pointer transition-all flex items-start justify-between ${
                        selectedTemplate === tpl.name
                          ? 'border-primary bg-primary/10 text-white'
                          : 'border-white/5 bg-white/[0.01] text-text-muted hover:bg-white/[0.02]'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-[11px] text-white">{tpl.title}</p>
                        <p className="text-[10px] mt-1 leading-normal">{tpl.body.substring(0, 70)}...</p>
>>>>>>> origin/main
                      </div>
                    </label>
                  ))}
                </div>
<<<<<<< HEAD
              )}
            </div>

            {/* Preview */}
            {activeTemplate?.body && selectedLead && (
              <div className="p-3 rounded-xl border border-white/5 bg-black/20">
                <p className="text-[9px] uppercase font-bold tracking-wider mb-1.5" style={{ color: 'rgba(255,255,255,0.30)' }}>
                  Live Preview
                </p>
                <p className="text-[12px] leading-relaxed italic" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  "{activeTemplate.body.replace(/\{\{1\}\}/g, selectedLead.name).replace(/\[Name\]/g, selectedLead.name)}"
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={sendingTemplate || selectedLeadId === '' || !selectedTemplate}
              className="w-full py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-40 cursor-pointer flex items-center justify-center gap-2"
              style={{
                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                color: '#0f0e0a',
                boxShadow: '0 4px 16px rgba(218,164,100,0.25)',
              }}
            >
              {sendingTemplate ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                  Dispatching…
                </>
              ) : (
                <>
                  <Zap size={15} />
                  Send WhatsApp Template
                </>
              )}
            </button>
          </form>
        </div>

        {/* Panel 2: Incoming Message Simulator */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-xl flex flex-col gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center">
              <MessageSquare size={17} style={{ color: 'var(--secondary)' }} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Webhook Simulator</h3>
              <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.40)' }}>
                Simulate customer reply · Triggers Gemini sentiment analysis
              </p>
            </div>
          </div>

          <form onSubmit={handleSimulateIncoming} className="space-y-4 flex-1">
            <div>
              <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">
                Customer Phone Number
              </label>
=======
              </div>

              {/* Live Preview */}
              <div className="p-3 bg-black/20 rounded-lg border border-white/5 space-y-1.5">
                <span className="text-[9px] uppercase font-bold text-text-muted">Live Preview</span>
                <p className="leading-relaxed text-white text-[11px] italic">
                  "{activeTemplateBody.replace('[Name]', selectedLeadId !== '' ? leads.find(l => l.id === selectedLeadId)?.name || 'Prospect' : 'Prospect')}"
                </p>
              </div>

              <button
                type="submit"
                disabled={sendingTemplate || selectedLeadId === ''}
                className="w-full py-3 bg-gradient-to-r from-primary to-[#8b5cf6] hover:from-[#a855f7] hover:to-[#6366f1] text-white font-semibold rounded-xl transition-all shadow-md shadow-primary/25 disabled:opacity-50 cursor-pointer"
              >
                {sendingTemplate ? 'Dispatching template...' : 'Send WhatsApp Template'}
              </button>
            </form>
          </div>
        </div>

        {/* Panel 2: Interactive Webhook Simulator */}
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-xl">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2 text-white">
            <MessageSquare className="h-5 w-5 text-secondary" />
            Interactive Webhook & Message Simulator
          </h3>
          <p className="text-xs text-text-muted mb-6">
            Test the incoming WhatsApp webhook flow. Type a customer reply message and submit to trigger Gemini's real-time sentiment extraction.
          </p>

          <form onSubmit={handleSimulateIncoming} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">Customer Phone Number</label>
>>>>>>> origin/main
              <input
                type="text"
                required
                value={simPhone}
                onChange={(e) => setSimPhone(e.target.value)}
<<<<<<< HEAD
                placeholder="+919876543210"
                className="w-full px-3 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary/50"
              />
            </div>

            <div className="flex-1">
              <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">
                Customer Reply Message
              </label>
              <textarea
                required
                rows={5}
                value={simMessage}
                onChange={(e) => setSimMessage(e.target.value)}
                placeholder={"Try typing:\n'Looks great! I'm highly interested, let's connect.'\nor\n'This is too expensive, I'll pass.'"}
                className="w-full px-3 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary/50 resize-none leading-relaxed"
              />
            </div>

            {/* Sentiment Hint Chips */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Positive 👍', msg: "I'm very interested, let's connect!" },
                { label: 'Negative 👎', msg: 'Fees are too high, no thanks.' },
                { label: 'Neutral 🤔', msg: 'Can you send more details?' },
              ].map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSimMessage(s.msg)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-all"
                  style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.50)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.10)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; }}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={simulatingIncoming || !simPhone || !simMessage.trim()}
              className="w-full py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-40 cursor-pointer flex items-center justify-center gap-2"
              style={{
                background: 'linear-gradient(135deg, var(--secondary), var(--accent))',
                color: '#0f0e0a',
                boxShadow: '0 4px 16px rgba(119,193,174,0.20)',
              }}
            >
              {simulatingIncoming ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                  Processing…
                </>
              ) : (
                <>
                  <MessageSquare size={15} />
                  Simulate Customer Message
                </>
              )}
=======
                placeholder="+919999988888"
                className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">Incoming Message Content</label>
              <textarea
                required
                rows={4}
                value={simMessage}
                onChange={(e) => setSimMessage(e.target.value)}
                placeholder="Type customer reply, e.g. 'Looks great, let's proceed with enrollment!' or 'Fees are too expensive, no thanks.'"
                className="w-full px-3 py-2 bg-white/[0.03] border border-white/10 rounded-lg text-white focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={simulatingIncoming || !simPhone || !simMessage.trim()}
              className="w-full py-3 bg-secondary hover:bg-cyan-500 text-white font-semibold rounded-xl transition-all shadow-md shadow-secondary/25 disabled:opacity-50 cursor-pointer"
            >
              {simulatingIncoming ? 'Simulating message processing...' : 'Simulate Customer Message'}
>>>>>>> origin/main
            </button>
          </form>
        </div>
      </div>

<<<<<<< HEAD
      {/* Event Log */}
      <div className="p-5 rounded-2xl glass-panel border border-white/5 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
            Live Event Log
          </h4>
          {logs.length > 0 && (
            <button
              onClick={() => setLogs([])}
              className="text-[11px] cursor-pointer transition-all"
              style={{ color: 'rgba(255,255,255,0.30)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.60)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.30)'; }}
            >
              Clear
            </button>
          )}
        </div>
        <div className="bg-[#0b0c10] rounded-xl border border-white/[0.05] p-4 font-mono text-[11px] max-h-52 overflow-y-auto space-y-2">
          {logs.length === 0 ? (
            <p className="text-center py-4" style={{ color: 'rgba(255,255,255,0.25)' }}>
              No events captured yet. Send a template or simulate a message.
            </p>
          ) : (
            logs.map((log, idx) => {
              const itemBg = log.type === 'success' ? 'rgba(34,197,94,0.03)' : log.type === 'error' ? 'rgba(239,68,68,0.03)' : 'rgba(255,255,255,0.01)';
              const itemBorder = log.type === 'success' ? 'rgba(34,197,94,0.1)' : log.type === 'error' ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.04)';
              return (
                <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-lg border leading-relaxed transition-all"
                  style={{ backgroundColor: itemBg, borderColor: itemBorder }}>
                  {log.type === 'success' ? (
                    <CheckCircle2 size={12} className="text-green-400 mt-0.5 shrink-0" />
                  ) : log.type === 'error' ? (
                    <AlertCircle size={12} className="text-red-400 mt-0.5 shrink-0" />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-1 shrink-0 block" />
                  )}
                  <div className="flex-1 min-w-0">
                    <span style={{ color: log.type === 'success' ? '#4ADE80' : log.type === 'error' ? '#FCA5A5' : 'rgba(255,255,255,0.65)' }}>
                      {log.text}
                    </span>
                  </div>
                  <span className="shrink-0 text-[9px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{log.time}</span>
                </div>
              );
            })
=======
      {/* Simulator Event Logs */}
      <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-xl">
        <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">Simulator Event Log Stream</h4>
        <div className="bg-black/35 rounded-xl border border-white/5 p-4 font-mono text-[10px] text-text-muted max-h-48 overflow-y-auto space-y-2">
          {logs.length === 0 ? (
            <p className="text-center py-6 text-xs text-text-muted">No simulation events captured yet.</p>
          ) : (
            logs.map((log, index) => (
              <div key={index} className="flex gap-2 leading-relaxed">
                <span className="text-primary font-bold">{`>>>`}</span>
                <span className="text-white">{log}</span>
              </div>
            ))
>>>>>>> origin/main
          )}
        </div>
      </div>
    </div>
  );
};
<<<<<<< HEAD

=======
>>>>>>> origin/main
export default WhatsAppTemplates;
