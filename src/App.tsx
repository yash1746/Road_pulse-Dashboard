import React, { useState, useEffect } from 'react';
import HeaderBar from './components/HeaderBar';
import NavTabs from './components/NavTabs';
import KPIcards from './components/KPIcards';
import SearchToolbar from './components/SearchToolbar';
import PotholeTable from './components/PotholeTable';
import HeatmapMap from './components/HeatmapMap';
import ContractorsGrid from './components/ContractorsGrid';
import { mockContractors } from './data';
import { supabase } from './lib/supabase';

export type Hazard = {
  id: string;
  location: string;
  coordinates: [number, number];
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  consensus: { passes: number; confidence: number };
  status: 'Unassigned' | 'In Repair' | 'Fixed';
  contractor: string | null;
  priority: 'P1' | 'P2' | 'P3';
};

export type Contractor = typeof mockContractors[0];

const App: React.FC = () => {
  // ----- Core state -----
  const [activeTab, setActiveTab] = useState<'board' | 'heatmap' | 'contractors'>('board');
  const [hazards, setHazards] = useState<Hazard[]>([]);
  const [contractors] = useState<Contractor[]>(mockContractors);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // ----- Filters -----
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Unassigned' | 'In Repair' | 'Fixed'>('All');
  const [severityFilter, setSeverityFilter] = useState<'All' | 'Critical' | 'High' | 'Medium' | 'Low'>('All');

  // ----- Data fetching & realtime -----
  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('hazards')
        .select('*')
        .order('reported_at', { ascending: false });
      if (error) {
        console.error('Supabase fetch error:', error);
        return;
      }
      const mapped = (data as any[]).map((row) => ({
        id: row.id,
        location: row.road_name,
        coordinates: [row.latitude, row.longitude] as [number, number],
        severity: row.severity.charAt(0) + row.severity.slice(1).toLowerCase() as Hazard['severity'],
        consensus: { passes: row.consensus_count ?? 0, confidence: row.confidence ?? 0 },
        status: row.status.charAt(0) + row.status.slice(1).toLowerCase() as Hazard['status'],
        contractor: row.assigned_contractor,
        priority: row.priority,
      }));
      setHazards(mapped);
    };
    fetchData();

    const channel = supabase
      .channel('hazards-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'hazards' }, (payload) => {
        const newRow = (payload.new || payload.old) as any;
        const mapped = {
          id: newRow.id,
          location: newRow.road_name,
          coordinates: [newRow.latitude, newRow.longitude] as [number, number],
          severity: newRow.severity.charAt(0) + newRow.severity.slice(1).toLowerCase() as Hazard['severity'],
          consensus: { passes: newRow.consensus_count ?? 0, confidence: newRow.confidence ?? 0 },
          status: newRow.status.charAt(0) + newRow.status.slice(1).toLowerCase() as Hazard['status'],
          contractor: newRow.assigned_contractor,
          priority: newRow.priority,
        };
        if (payload.eventType === 'INSERT') {
          setHazards((prev) => [mapped, ...prev]);
        } else if (payload.eventType === 'UPDATE') {
          setHazards((prev) => prev.map((h) => (h.id === mapped.id ? mapped : h)));
        } else if (payload.eventType === 'DELETE') {
          setHazards((prev) => prev.filter((h) => h.id !== mapped.id));
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // ----- Selection helpers -----
  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const selectAllVisible = () => {
    const visibleIds = filteredHazards.map((h) => h.id);
    const allSelected = visibleIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const deleteSelected = async () => {
    if (selectedIds.length === 0) return;
    try {
      const { error } = await supabase.from('hazards').delete().in('id', selectedIds);
      if (error) console.error('Delete selected error:', error);
    } catch (e) {
      console.error('Delete selected exception:', e);
    }
    setSelectedIds([]);
    // Refresh list to ensure UI reflects deletions
    await refreshData();
  }

  const deleteAll = async () => {
    const { error } = await supabase.from('hazards').delete().neq('id', '');
    if (error) console.error('Delete all error:', error);
    setSelectedIds([]);
    await refreshData();
  };

  // ----- Filtered data -----
  const filteredHazards = hazards.filter((h) => {
    const matchesSearch =
      h.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (h.contractor?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    const matchesStatus = statusFilter === 'All' || h.status === statusFilter;
    const matchesSeverity = severityFilter === 'All' || h.severity === severityFilter;
    return matchesSearch && matchesStatus && matchesSeverity;
  });

  // ----- KPI -----
  const kpi = {
    verified: filteredHazards.length,
    critical: filteredHazards.filter((h) => h.severity === 'Critical').length,
    unassigned: filteredHazards.filter((h) => h.status === 'Unassigned').length,
    inRepair: filteredHazards.filter((h) => h.status === 'In Repair').length,
    fixed: filteredHazards.filter((h) => h.status === 'Fixed').length,
  };

  // ----- Mutations -----
  const updateHazard = async (id: string, updates: Partial<Hazard>) => {
    const { error } = await supabase
      .from('hazards')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id);
    if (error) console.error('Supabase update error:', error);
    setHazards((prev) => prev.map((h) => (h.id === id ? { ...h, ...updates } : h)));
  };

  const exportCSV = () => {
    const headers = ['ID', 'Location', 'Severity', 'Status', 'Contractor', 'Priority'];
    const rows = filteredHazards.map((h) =>
      [h.id, h.location, h.severity, h.status, h.contractor ?? '', h.priority].join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    import('file-saver').then((m) => m.saveAs(blob, 'hazards.csv'));
  };

  const refreshData = async () => {
    const { data, error } = await supabase.from('hazards').select('*').order('reported_at', { ascending: false });
    if (!error) {
      const mapped = (data as any[]).map((row) => ({
        id: row.id,
        location: row.road_name,
        coordinates: [row.latitude, row.longitude] as [number, number],
        severity: row.severity.charAt(0) + row.severity.slice(1).toLowerCase() as Hazard['severity'],
        consensus: { passes: row.consensus_count ?? 0, confidence: row.confidence ?? 0 },
        status: row.status.charAt(0) + row.status.slice(1).toLowerCase() as Hazard['status'],
        contractor: row.assigned_contractor,
        priority: row.priority,
      }));
      setHazards(mapped);
    }
    setSearchQuery('');
    setStatusFilter('All');
    setSeverityFilter('All');
    setSelectedIds([]);
  };

  const logout = () => {
    console.log('Logout clicked');
  };

  // ----- Helpers -----
  const handleSelectHazard = (id: string) => {
    setActiveTab('heatmap');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderBar onRefresh={refreshData} onLogout={logout} />
      <NavTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-4 space-y-4 overflow-auto">
        {activeTab === 'board' && (
          <>
            <KPIcards kpi={kpi} />
            <SearchToolbar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              severityFilter={severityFilter}
              setSeverityFilter={setSeverityFilter}
              exportCSV={exportCSV}
              refreshData={refreshData}
              selectedCount={selectedIds.length}
              deleteSelected={deleteSelected}
              deleteAll={deleteAll}
              selectAllVisible={selectAllVisible}
            />
            <PotholeTable
              hazards={filteredHazards}
              contractors={contractors}
              updateHazard={updateHazard}
              onSelectHazard={handleSelectHazard}
              selectedIds={selectedIds}
              toggleSelect={toggleSelect}
              selectAllVisible={selectAllVisible}
            />
          </>
        )}
        {activeTab === 'heatmap' && <HeatmapMap hazards={filteredHazards} updateHazard={updateHazard} />}
        {activeTab === 'contractors' && <ContractorsGrid contractors={contractors} />}
      </main>
    </div>
  );
};

export default App;
