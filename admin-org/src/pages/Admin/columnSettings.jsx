import React, { useState } from 'react';
import { 
  Bell, 
  User, 
  Settings, 
  Filter, 
  Download, 
  Plus, 
  Maximize2, 
  Search, 
  Edit2, 
  Trash2, 
  GripVertical, 
  ChevronUp, 
  ChevronDown, 
  Check, 
  X,
  Menu
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_DATA = [
  { id: 101, status: 'Active', page: 'Invoice Entry', table: 'INV_HEADER', column: 'vendor_id', label: 'Carrier Code', visible: true, order: 1, mandatory: true, createdBy: 'sysadmin', updated: '2023-10-12' },
  { id: 102, status: 'Active', page: 'Invoice Entry', table: 'INV_HEADER', column: 'inv_dt', label: 'Invoice Date', visible: true, order: 2, mandatory: true, createdBy: 'sysadmin', updated: '2023-10-12' },
  { id: 103, status: 'Active', page: 'Invoice Entry', table: 'INV_HEADER', column: 'tot_amt', label: 'Total Amount', visible: true, order: 3, mandatory: true, createdBy: 'j.doe', updated: '2024-01-15' },
  { id: 104, status: 'Inactive', page: 'Invoice Entry', table: 'INV_EXT', column: 'currency_code', label: 'Currency', visible: false, order: 4, mandatory: false, createdBy: 'j.doe', updated: '2024-02-01' },
  { id: 105, status: 'Active', page: 'Shipment List', table: 'SHP_MAIN', column: 'bol_num', label: 'Bill of Lading', visible: true, order: 1, mandatory: true, createdBy: 'm.smith', updated: '2023-11-20' },
  { id: 106, status: 'Active', page: 'Shipment List', table: 'SHP_MAIN', column: 'org_city', label: 'Origin City', visible: true, order: 2, mandatory: false, createdBy: 'sysadmin', updated: '2023-11-20' },
  { id: 107, status: 'Active', page: 'Surcharge Lib', table: 'REF_SUR', column: 'code_id', label: 'Surcharge Code', visible: true, order: 1, mandatory: true, createdBy: 'admin', updated: '2024-03-10' },
  { id: 108, status: 'Active', page: 'Surcharge Lib', table: 'REF_SUR', column: 'desc_txt', label: 'Description', visible: true, order: 2, mandatory: false, createdBy: 'admin', updated: '2024-03-10' },
];

// --- Reusable Components ---

const Badge = ({ type, text }) => {
  const styles = type === 'Active' 
    ? 'bg-green-100 text-green-700 border-green-200' 
    : 'bg-red-50 text-red-600 border-red-100';
  
  return (
    <span className={`px-2 py-0.5 text-[11px] font-semibold border rounded-sm ${styles}`}>
      {text}
    </span>
  );
};

const BooleanBadge = ({ value }) => {
  return value ? (
    <span className="text-xs font-medium text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">Yes</span>
  ) : (
    <span className="text-xs text-gray-400">No</span>
  );
};

const IconButton = ({ icon: Icon, onClick, className }) => (
  <button 
    onClick={onClick}
    className={`p-1.5 rounded hover:bg-gray-100 border border-transparent hover:border-gray-300 text-gray-600 transition-all ${className}`}
  >
    <Icon size={16} />
  </button>
);

const ToggleSwitch = ({ checked, onChange }) => (
  <button 
    onClick={onChange}
    className={`w-8 h-4 flex items-center rounded-full p-0.5 duration-300 ease-in-out ${checked ? 'bg-[#0B2C3D]' : 'bg-gray-300'}`}
  >
    <div className={`bg-white w-3 h-3 rounded-full shadow-md transform duration-300 ease-in-out ${checked ? 'translate-x-4' : ''}`}></div>
  </button>
);

// --- Main Application ---

export default function columnSettings() {
  const [data, setData] = useState(INITIAL_DATA);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Drag and Drop State
  const [draggedItemIndex, setDraggedItemIndex] = useState(null);

  // --- Handlers ---

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    setData(sortedData);
  };

  const handleToggleVisibility = (id) => {
    setData(data.map(item => item.id === id ? { ...item, visible: !item.visible } : item));
  };

  const handleDragStart = (index) => {
    setDraggedItemIndex(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItemIndex === null || draggedItemIndex === index) return;
    
    const newData = [...data];
    const draggedItem = newData[draggedItemIndex];
    newData.splice(draggedItemIndex, 1);
    newData.splice(index, 0, draggedItem);
    
    setDraggedItemIndex(index);
    setData(newData);
  };

  const handleDragEnd = () => {
    setDraggedItemIndex(null);
    // In a real app, here we would re-calculate 'order' numbers and save to backend
  };

  // --- UI Sections ---

  return (
    <div className="min-h-screen bg-[#F4F6F8] font-sans text-slate-800">
      
      {/* 1. Top Navigation Bar - Dark Navy */}
      <nav className="bg-[#0B2C3D] text-white h-12 flex items-center justify-between px-4 shadow-md sticky top-0 z-50">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-blue-500 rounded-sm flex items-center justify-center font-bold text-xs">F</div>
            <span className="font-semibold tracking-wide text-sm uppercase">Freight Audit</span>
          </div>
          
          <div className="flex h-12">
            <button className="px-4 text-xs font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-colors h-full">
              Invoice Management
            </button>
            <button className="px-4 text-xs font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-colors h-full">
              Administration
            </button>
            <button className="px-4 text-xs font-medium text-white bg-white/10 border-b-2 border-blue-400 h-full">
              Master Data
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="text-gray-300 hover:text-white"><Search size={16} /></button>
          <button className="text-gray-300 hover:text-white relative">
            <Bell size={16} />
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full border border-[#0B2C3D]"></span>
          </button>
          <div className="w-7 h-7 bg-blue-800 rounded-full flex items-center justify-center border border-blue-600 text-xs font-bold cursor-pointer">
            JD
          </div>
        </div>
      </nav>

      {/* 2. Breadcrumbs & Header */}
      <div className="px-6 py-3">
        <div className="flex items-center text-xs text-gray-500 mb-2">
          <span className="hover:text-[#0B2C3D] cursor-pointer">Home</span>
          <span className="mx-2">/</span>
          <span className="hover:text-[#0B2C3D] cursor-pointer">Master Data</span>
          <span className="mx-2">/</span>
          <span className="text-[#0B2C3D] font-semibold">Column Settings</span>
        </div>
      </div>

      {/* 3. Main Content Card */}
      <div className="px-6 pb-6">
        <div className="bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
          
          {/* Card Toolbar */}
          <div className="px-5 py-3 border-b border-gray-200 flex justify-between items-center bg-white">
            <h1 className="text-lg font-bold text-slate-800 tracking-tight">Column Settings Management</h1>
            
            <div className="flex items-center space-x-2">
              <div className="relative group">
                 <button className="flex items-center space-x-1 px-3 py-1.5 border border-gray-300 rounded-sm text-xs font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-400">
                   <Filter size={14} className="mr-1"/> Filter
                 </button>
              </div>
              <button className="p-1.5 border border-gray-300 rounded-sm text-gray-600 hover:bg-gray-50 hover:border-gray-400">
                <Download size={16} />
              </button>
              <button className="p-1.5 border border-gray-300 rounded-sm text-gray-600 hover:bg-gray-50 hover:border-gray-400">
                <Maximize2 size={16} />
              </button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center space-x-1 px-3 py-1.5 bg-[#0B2C3D] text-white rounded-sm text-xs font-medium hover:bg-[#071f2d] shadow-sm"
              >
                <Plus size={14} />
                <span>Add Configuration</span>
              </button>
            </div>
          </div>

          {/* 4. The Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#F8F9FA] text-slate-600 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider w-10"></th> {/* Drag Handle */}
                  <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider w-20">Actions</th>
                  <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider w-24">Status</th>
                  
                  {['Page Name', 'Table Name', 'Column Name', 'Display Label'].map((header) => (
                    <th 
                      key={header}
                      className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider cursor-pointer hover:bg-gray-200 group"
                      onClick={() => handleSort(header === 'Page Name' ? 'page' : header === 'Table Name' ? 'table' : header === 'Column Name' ? 'column' : 'label')}
                    >
                      <div className="flex items-center space-x-1">
                        <span>{header}</span>
                        <div className="flex flex-col text-gray-400 group-hover:text-gray-600">
                          <ChevronUp size={8} className="-mb-0.5"/>
                          <ChevronDown size={8} />
                        </div>
                      </div>
                    </th>
                  ))}

                  <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-center w-20">Visible</th>
                  <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-center w-20">Order</th>
                  <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-center w-20">Req.</th>
                  <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider">Created By</th>
                  <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider">Last Updated</th>
                </tr>
              </thead>
              
              <tbody className="text-xs divide-y divide-gray-100">
                {data.map((row, index) => (
                  <tr 
                    key={row.id} 
                    className={`hover:bg-blue-50/30 transition-colors group ${draggedItemIndex === index ? 'bg-blue-50 opacity-50' : ''}`}
                    draggable
                    onDragStart={() => handleDragStart(index)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDragEnd={handleDragEnd}
                  >
                    {/* Drag Handle */}
                    <td className="px-2 py-2 text-center text-gray-300 cursor-move group-hover:text-gray-500">
                      <GripVertical size={14} />
                    </td>

                    {/* Actions */}
                    <td className="px-3 py-2">
                      <div className="flex items-center space-x-1">
                        <IconButton icon={Edit2} className="text-blue-600" />
                        <IconButton icon={Trash2} className="text-red-500 hover:text-red-700" />
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-3 py-2">
                      <Badge type={row.status} text={row.status} />
                    </td>

                    {/* Data Columns */}
                    <td className="px-3 py-2 font-medium text-slate-700">{row.page}</td>
                    <td className="px-3 py-2 text-slate-500 font-mono text-[11px]">{row.table}</td>
                    <td className="px-3 py-2 text-slate-500 font-mono text-[11px]">{row.column}</td>
                    <td className="px-3 py-2 text-slate-800 font-semibold">{row.label}</td>

                    {/* Controls */}
                    <td className="px-3 py-2 text-center">
                      <div className="flex justify-center">
                        <ToggleSwitch checked={row.visible} onChange={() => handleToggleVisibility(row.id)} />
                      </div>
                    </td>

                    <td className="px-3 py-2 text-center">
                      <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-600 rounded-sm border border-gray-200">
                        {row.order}
                      </span>
                    </td>

                    <td className="px-3 py-2 text-center">
                      <BooleanBadge value={row.mandatory} />
                    </td>

                    {/* Meta */}
                    <td className="px-3 py-2 text-gray-500">{row.createdBy}</td>
                    <td className="px-3 py-2 text-gray-500">{row.updated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer / Pagination */}
          <div className="border-t border-gray-200 px-4 py-2 flex items-center justify-between bg-gray-50">
             <span className="text-xs text-gray-500">Showing 1 to {data.length} of {data.length} entries</span>
             <div className="flex space-x-1">
               <button className="px-2 py-1 border border-gray-300 bg-white text-xs rounded-sm hover:bg-gray-100 text-gray-600">Previous</button>
               <button className="px-2 py-1 border border-[#0B2C3D] bg-[#0B2C3D] text-white text-xs rounded-sm">1</button>
               <button className="px-2 py-1 border border-gray-300 bg-white text-xs rounded-sm hover:bg-gray-100 text-gray-600">Next</button>
             </div>
          </div>
        </div>
      </div>

      {/* 6. Modal Popup */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded w-[500px] shadow-xl border border-gray-200 animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="bg-[#0B2C3D] px-4 py-3 rounded-t flex justify-between items-center">
              <h3 className="text-white text-sm font-semibold tracking-wide">Add New Configuration</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-300 hover:text-white">
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-600 uppercase">Target Page</label>
                  <select className="w-full text-sm border border-gray-300 rounded-sm p-2 focus:ring-1 focus:ring-[#0B2C3D] outline-none">
                    <option>Select Page...</option>
                    <option>Invoice Entry</option>
                    <option>Shipment List</option>
                    <option>Surcharge Library</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-600 uppercase">Database Table</label>
                  <select className="w-full text-sm border border-gray-300 rounded-sm p-2 focus:ring-1 focus:ring-[#0B2C3D] outline-none">
                    <option>Select Table...</option>
                    <option>INV_HEADER</option>
                    <option>SHP_MAIN</option>
                    <option>REF_SUR</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 uppercase">Column (DB Name)</label>
                <select className="w-full text-sm border border-gray-300 rounded-sm p-2 focus:ring-1 focus:ring-[#0B2C3D] outline-none font-mono">
                  <option>Select Column...</option>
                  <option>vendor_id</option>
                  <option>tot_amt</option>
                  <option>bol_num</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 uppercase">Display Label</label>
                <input 
                  type="text" 
                  placeholder="Enter User Facing Label" 
                  className="w-full text-sm border border-gray-300 rounded-sm p-2 focus:ring-1 focus:ring-[#0B2C3D] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-center space-x-2">
                   <input type="checkbox" id="visible" className="rounded-sm border-gray-300 text-[#0B2C3D] focus:ring-[#0B2C3D]" />
                   <label htmlFor="visible" className="text-sm text-gray-700">Default Visible</label>
                </div>
                <div className="flex items-center space-x-2">
                   <input type="checkbox" id="mandatory" className="rounded-sm border-gray-300 text-[#0B2C3D] focus:ring-[#0B2C3D]" />
                   <label htmlFor="mandatory" className="text-sm text-gray-700">Mandatory Field</label>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end space-x-2 rounded-b">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border border-gray-300 bg-white text-gray-700 text-xs font-semibold rounded-sm hover:bg-gray-100"
              >
                Cancel
              </button>
              <button 
                className="px-4 py-2 bg-[#0B2C3D] text-white text-xs font-semibold rounded-sm hover:bg-[#071f2d]"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}