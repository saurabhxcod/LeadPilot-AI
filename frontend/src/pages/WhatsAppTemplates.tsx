import React, { useState, useEffect } from 'react';
import { leadsApi, whatsappApi } from '../services/api';
import {
  MessageSquare,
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
  }, []);

  const handleLeadChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedLeadId(val === '' ? '' : parseInt(val));
    
    // Auto fill phone in simulation panel
    const lead = leads.find((l) => l.id === parseInt(val));
    if (lead) {
      setSimPhone(lead.phone);
    }
  };

  const handleSendTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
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
      const logMsg = `[Simulated Reply Received] Incoming msg from ${result.lead}: "${simMessage}" (AI Sentiment: ${result.sentiment})`;
      setLogs((prev) => [logMsg, ...prev]);
      setSimMessage('');
      alert(`Simulation completed! Detected Sentiment: ${result.sentiment}`);
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Simulation target error. Check phone number format.');
    } finally {
      setSimulatingIncoming(false);
    }
  };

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
                      </div>
                    </label>
                  ))}
                </div>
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
              <input
                type="text"
                required
                value={simPhone}
                onChange={(e) => setSimPhone(e.target.value)}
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
            </button>
          </form>
        </div>
      </div>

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
          )}
        </div>
      </div>
    </div>
  );
};
export default WhatsAppTemplates;
