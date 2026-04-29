import React, { useState, useMemo, useRef, useEffect } from 'react'; 

import {  

  ChevronDown,  

  ChevronRight,  

  Activity,  

  Clock,  

  CheckCircle2,  

  Users,  

  Server, 

  Layers, 

  Flag, 

  CalendarDays, 

  Plus, 

  X, 

  Save, 

  Edit3, 

  Trash2, 

  ImagePlus, 

  Undo2, 

  Redo2, 

  Download, 

  GripVertical, 

  Upload, 

  RotateCcw, 

  FileSignature 

} from 'lucide-react'; 

  

// Initial Project Data 

const INITIAL_PROJECT_DATA = [ 

  { 

    id: 'initiation', 

    title: 'REX Initiation', 

    icon: 'flag', 

    color: 'bg-blue-500', 

    tasks: [ 

      { id: 'i1', name: 'Master Service Agreement (MSA) Signed', owner: 'RC & Customer', start: 0, end: 0.8, type: 'bar' }, 

      { id: 'i2', name: 'Statement of Work (SoW) Signed', owner: 'RC & Customer', start: 0, end: 0.8, type: 'bar' }, 

      { id: 'i3', name: 'Project Manager (PM) Assigned', owner: 'RC', start: 0.8, end: 1.0, type: 'milestone', label: 'M' }, 

    ] 

  }, 

  { 

    id: 'planning_pd', 

    title: 'REX Planning - Planning & Design (P&D)', 

    icon: 'layers', 

    color: 'bg-teal-500', 

    tasks: [ 

      { id: 'p1', name: 'Project Kickoff', owner: 'RC & Customer', start: 1, end: 2, type: 'bar' }, 

      { id: 'p2', name: 'User/Agent Profiles', owner: 'RC & Customer', start: 1, end: 2, type: 'bar' }, 

      { id: 'p3', name: 'Call Handling & Routing Requirements', owner: 'RC & Customer', start: 1, end: 2, type: 'bar' }, 

      { id: 'p4', name: 'User/Agent Feature Discovery', owner: 'RC & Customer', start: 1, end: 2, type: 'bar' }, 

      { id: 'p5', name: 'Network Readiness Assessment (NRA)', owner: 'RC & Customer', start: 1, end: 2, type: 'bar' }, 

      { id: 'p6', name: 'BRD Sign-Off', owner: 'RC & Customer', start: 2, end: 2.2, type: 'milestone', label: 'M' }, 

    ] 

  }, 

  { 

    id: 'planning_build', 

    title: 'REX Planning - Cloud Build Out (Build)', 

    icon: 'server', 

    color: 'bg-cyan-500', 

    tasks: [ 

      { id: 'b1', name: 'Upload Business Requirements Document (BRD)', owner: 'RC & Customer', start: 1, end: 2, type: 'bar' }, 

      { id: 'b2', name: 'Upload Users/Agents', owner: 'RC & Customer', start: 1, end: 2, type: 'bar' }, 

      { id: 'b3', name: 'Direct Connect', owner: 'RC & Customer', start: 1, end: 2, type: 'bar' }, 

      { id: 'b4', name: 'Build Site Templates', owner: 'RC & Customer', start: 1, end: 2, type: 'bar' }, 

      { id: 'b5', name: 'Build Sign-Off', owner: 'RC & Customer', start: 2, end: 2.2, type: 'milestone', label: 'M' }, 

    ] 

  }, 

  { 

    id: 'planning_training', 

    title: 'REX Planning - Training Services', 

    icon: 'users', 

    color: 'bg-indigo-400', 

    tasks: [ 

      { id: 't1', name: 'Administrator & Helpdesk', owner: 'RC & Customer', start: 2, end: 9, type: 'bar' }, 

      { id: 't2', name: 'End-User', owner: 'RC & Customer', start: 2, end: 9, type: 'bar' }, 

    ] 

  }, 

  { 

    id: 'execution_phases', 

    title: 'REX Execution - Phases', 

    icon: 'activity', 

    color: 'bg-emerald-500', 

    tasks: [ 

      { id: 'e1', name: 'Phase 1 - CI', owner: 'RC & Customer', sites: 15, users: 150, start: 2, end: 3, type: 'phase' }, 

      { id: 'e2', name: 'Phase 2 - Prod', owner: 'RC & Customer', sites: 250, users: 2500, start: 3, end: 4, type: 'phase' }, 

      { id: 'e3', name: 'Phase 3 - Prod', owner: 'RC & Customer', sites: 450, users: 4500, start: 4, end: 5, type: 'phase' }, 

      { id: 'e4', name: 'Phase 4 - Prod', owner: 'RC & Customer', sites: 500, users: 5000, start: 5, end: 6, type: 'phase' }, 

      { id: 'e5', name: 'Phase 5 - Prod', owner: 'RC & Customer', sites: 450, users: 4500, start: 6, end: 7, type: 'phase' }, 

      { id: 'e6', name: 'Phase 6 - Prod', owner: 'RC & Customer', sites: 225, users: 2250, start: 7, end: 8, type: 'phase' }, 

      { id: 'e7', name: 'Phase 7 - Prod', owner: 'RC & Customer', sites: 0, users: 0, start: 8, end: 9, type: 'phase' }, 

    ] 

  }, 

  { 

    id: 'execution_porting', 

    title: 'REX Execution - Porting', 

    icon: 'calendar', 

    color: 'bg-sky-500', 

    tasks: [ 

      { id: 'po1', name: 'Provide Number List for All Sites & Review', owner: 'Customer', start: 2, end: 3, type: 'bar' }, 

      { id: 'po2', name: 'Complete LOA Forms & Provide Bill Copies', owner: 'Customer', start: 2, end: 3, type: 'bar' }, 

      { id: 'po3', name: 'Submit Porting Requests', owner: 'RC', start: 2, end: 9, type: 'bar' }, 

      { id: 'po4', name: 'Firm Order Commitment (FOC) Received', owner: 'Existing Carrier(s)', start: 2, end: 9, type: 'bar' }, 

      { id: 'po5', name: 'Confirm Porting Completion', owner: 'RC & Customer', start: 2, end: 9, type: 'bar' }, 

    ] 

  }, 

  { 

    id: 'closure', 

    title: 'REX Project Closure', 

    icon: 'check', 

    color: 'bg-purple-500', 

    tasks: [ 

      { id: 'c1', name: 'Phase Closure & Transition to Support', owner: 'RC & Customer', start: 2, end: 9, type: 'bar' }, 

      { id: 'c2', name: 'Final Closure & Transition by Phase', owner: 'RC & Customer', start: 2, end: 9, type: 'bar' }, 

    ] 

  } 

]; 

  

const getIconComponent = (iconName) => { 

  switch (iconName) { 

    case 'flag': return <Flag className="w-4 h-4" />; 

    case 'layers': return <Layers className="w-4 h-4" />; 

    case 'server': return <Server className="w-4 h-4" />; 

    case 'users': return <Users className="w-4 h-4" />; 

    case 'activity': return <Activity className="w-4 h-4" />; 

    case 'calendar': return <CalendarDays className="w-4 h-4" />; 

    case 'check': return <CheckCircle2 className="w-4 h-4" />; 

    default: return <Activity className="w-4 h-4" />; 

  } 

}; 

  

// Owner Avatar Component 

const OwnerAvatar = ({ owner }) => { 

  const getInitials = (name) => { 

    if (!name) return '??'; 

    if (name === 'RC & Customer') return 'RC+'; 

    if (name === 'Existing Carrier(s)') return 'EX'; 

    if (name === 'Customer') return 'CU'; 

    if (name === 'RC') return 'RC'; 

    return name.substring(0, 2).toUpperCase(); 

  }; 

  

  const getBgColor = (name) => { 

    if (!name) return 'bg-slate-50 text-slate-700 border-slate-200'; 

    if (name.includes('Customer')) return 'bg-blue-50 text-blue-700 border-blue-200'; 

    if (name === 'RC') return 'bg-emerald-50 text-emerald-700 border-emerald-200'; 

    if (name.includes('Carrier')) return 'bg-purple-50 text-purple-700 border-purple-200'; 

    return 'bg-slate-50 text-slate-700 border-slate-200'; 

  }; 

  

  return ( 

    <div className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getBgColor(owner)} flex items-center justify-center whitespace-nowrap overflow-hidden text-ellipsis`} title={owner}> 

      {getInitials(owner)} 

    </div> 

  ); 

}; 

  

  

export default function App() { 

  // Shared Configuration States 

  const [projectTitle, setProjectTitle] = useState('REX Timeline Genie'); 

  const [customerName, setCustomerName] = useState(''); 

  const [clientPartnerName, setClientPartnerName] = useState(''); 

  const [psQuoteNumber, setPsQuoteNumber] = useState(''); 

  const [projectDate, setProjectDate] = useState(''); 

  const [projectData, setProjectData] = useState(INITIAL_PROJECT_DATA); 

  const [timeScale, setTimeScale] = useState('months');  

  const [barStyle, setBarStyle] = useState('3D');  

  const [metricType, setMetricType] = useState('sites');  

  const [timelineLength, setTimelineLength] = useState(9);  

  const [logoUrl, setLogoUrl] = useState(null); 

  const [logoUrl2, setLogoUrl2] = useState(null); 

  const [watermarkUrl, setWatermarkUrl] = useState('Gemini_Generated_Image_9yeb7i9yeb7i9yeb.jpg'); 

  

  const fileInputRef = useRef(null); 

  

  // Local UI States 

  const [expandedGroups, setExpandedGroups] = useState( 

    INITIAL_PROJECT_DATA.reduce((acc, group) => ({ ...acc, [group.id]: true }), {}) 

  ); 

  const [pastData, setPastData] = useState([]); 

  const [futureData, setFutureData] = useState([]); 

  const [editingContext, setEditingContext] = useState(null);  

  const [editingGroup, setEditingGroup] = useState(null);  

  const [selectedTaskType, setSelectedTaskType] = useState('bar'); 

  

  // Interactive Drag States (Timeline Bars) 

  const [dragState, setDragState] = useState(null); 

  const [liveDrag, setLiveDrag] = useState(null); 

  const dragRef = useRef(null); 

  const liveDragRef = useRef(null); 

  const projectDataRef = useRef(projectData); 

  const wasDraggedRef = useRef(false); 

  

  // Task Reordering Drag States 

  const [draggingRow, setDraggingRow] = useState(null); 

  const [dragOverRow, setDragOverRow] = useState(null); 

  

  // Phase Reordering Drag States 

  const [draggingGroup, setDraggingGroup] = useState(null); 

  const [dragOverGroup, setDragOverGroup] = useState(null); 

  

  // Genie Mascot States 

  const [genieMessageIndex, setGenieMessageIndex] = useState(0); 

  const [isGenieSpinning, setIsGenieSpinning] = useState(false); 

  

  const GENIE_MESSAGES = [ 

    customerName ? `Welcome ${customerName}! Let's plan a rollout schedule for your project together.` : "Welcome! Let's plan a rollout schedule for your project together.", 

    "Your timeline is my command!", 

    "Poof! Another phase added! ✨", 

    "I grant you 3 weeks of buffer! 🧞‍♂️", 

    "Phenomenal scheduling power! 🌌", 

    "You ain't never had a PM like me! 🎶", 

    "Don't forget to click Save! 💾" 

  ]; 

  

  const handleGenieClick = () => { 

    setGenieMessageIndex((prev) => (prev + 1) % GENIE_MESSAGES.length); 

    setIsGenieSpinning(true); 

    setTimeout(() => setIsGenieSpinning(false), 500); 

  }; 

  

  useEffect(() => { dragRef.current = dragState; }, [dragState]); 

  useEffect(() => { liveDragRef.current = liveDrag; }, [liveDrag]); 

  useEffect(() => { projectDataRef.current = projectData; }, [projectData]); 

  

  const TIME_UNITS = Array.from({ length: timelineLength }, (_, i) => `${timeScale === 'months' ? 'Month' : 'Week'} ${i}`); 

  const TOTAL_UNITS = TIME_UNITS.length; 

  

  const toggleGroup = (groupId) => { 

    setExpandedGroups(prev => ({ ...prev, [groupId]: !prev[groupId] })); 

  }; 

  

  const handleLogoUpload = (e) => { 

    const file = e.target.files[0]; 

    if (file) { 

      const reader = new FileReader(); 

      reader.onloadend = () => { 

        setLogoUrl(reader.result); 

      }; 

      reader.readAsDataURL(file); 

    } 

  }; 

  

  const handleLogoUpload2 = (e) => { 

    const file = e.target.files[0]; 

    if (file) { 

      const reader = new FileReader(); 

      reader.onloadend = () => { 

        setLogoUrl2(reader.result); 

      }; 

      reader.readAsDataURL(file); 

    } 

  }; 

  

  // --- History Management --- 

  const updateDataWithHistory = (newData) => { 

    setPastData(prev => [...prev, projectData]); 

    setProjectData(newData); 

    setFutureData([]);  

  }; 

  

  const handleUndo = () => { 

    if (pastData.length === 0) return; 

    const previousState = pastData[pastData.length - 1]; 

    const newPast = pastData.slice(0, pastData.length - 1); 

     

    setFutureData(prev => [projectData, ...prev]); 

    setProjectData(previousState); 

    setPastData(newPast); 

  }; 

  

  const handleRedo = () => { 

    if (futureData.length === 0) return; 

    const nextState = futureData[0]; 

    const newFuture = futureData.slice(1); 

  

    setPastData(prev => [...prev, projectData]); 

    setProjectData(nextState); 

    setFutureData(newFuture); 

  }; 

  

  const handleReset = () => { 

    if (window.confirm("Are you sure you want to reset all phases and tasks to the original template? This will wipe your current timeline.")) { 

      updateDataWithHistory(INITIAL_PROJECT_DATA); 

    } 

  }; 

  

  // --- Import / Export Handlers --- 

  const triggerDownload = (fileName) => { 

    const exportData = { 

      projectTitle, 

      customerName, 

      clientPartnerName, 

      psQuoteNumber, 

      projectDate, 

      projectData, 

      timeScale, 

      barStyle, 

      metricType, 

      timelineLength, 

      logoUrl, 

      logoUrl2 

    }; 

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2)); 

    const downloadAnchorNode = document.createElement('a'); 

    downloadAnchorNode.setAttribute("href", dataStr); 

    downloadAnchorNode.setAttribute("download", fileName.endsWith('.json') ? fileName : `${fileName}.json`); 

    document.body.appendChild(downloadAnchorNode); 

    downloadAnchorNode.click(); 

    downloadAnchorNode.remove(); 

  }; 

  

  const handleExportProject = () => { 

    const defaultFileName = `${(customerName || 'Customer').replace(/[^a-z0-9]/gi, '_')}_${(projectTitle || 'Project').replace(/[^a-z0-9]/gi, '_')}`.toLowerCase(); 

    triggerDownload(defaultFileName); 

  }; 

  

  const handleSaveAsProject = () => { 

    const defaultFileName = `${(customerName || 'Customer').replace(/[^a-z0-9]/gi, '_')}_${(projectTitle || 'Project').replace(/[^a-z0-9]/gi, '_')}`.toLowerCase(); 

     

    const fileName = window.prompt("Save As (Enter file name):", defaultFileName); 

    if (fileName) { 

      triggerDownload(fileName); 

    } 

  }; 

  

  const handleImportProject = (event) => { 

    const file = event.target.files[0]; 

    if (!file) return; 

  

    const reader = new FileReader(); 

    reader.onload = (e) => { 

      try { 

        const importedData = JSON.parse(e.target.result); 

        if (importedData.projectData) { 

          setPastData(prev => [...prev, projectData]); // Save current state to history for easy undo 

          if (importedData.projectTitle !== undefined) setProjectTitle(importedData.projectTitle); 

          if (importedData.customerName !== undefined) setCustomerName(importedData.customerName); 

          if (importedData.clientPartnerName !== undefined) setClientPartnerName(importedData.clientPartnerName); 

          if (importedData.psQuoteNumber !== undefined) setPsQuoteNumber(importedData.psQuoteNumber); 

          if (importedData.projectDate !== undefined) setProjectDate(importedData.projectDate); 

          if (importedData.projectData !== undefined) setProjectData(importedData.projectData); 

          if (importedData.timeScale !== undefined) setTimeScale(importedData.timeScale); 

          if (importedData.barStyle !== undefined) setBarStyle(importedData.barStyle); 

          if (importedData.metricType !== undefined) setMetricType(importedData.metricType); 

          if (importedData.timelineLength !== undefined) setTimelineLength(importedData.timelineLength); 

          if (importedData.logoUrl !== undefined) setLogoUrl(importedData.logoUrl); 

          if (importedData.logoUrl2 !== undefined) setLogoUrl2(importedData.logoUrl2); 

          setFutureData([]); 

        } 

      } catch (error) { 

        console.error("Error reading valid project JSON file.", error); 

      } 

    }; 

    reader.readAsText(file); 

    event.target.value = null; // Reset input 

  }; 

  

  // --- HTML5 Row Reordering Drag Logic --- 

  const handleRowDragStart = (e, groupId, index) => { 

    e.stopPropagation(); 

    if (dragState) { 

      e.preventDefault(); 

      return; 

    } 

    setDraggingRow({ groupId, index }); 

  }; 

  

  const handleRowDragOver = (e, groupId, index) => { 

    e.preventDefault(); // Required to allow drop 

    e.stopPropagation(); 

    if (!draggingRow || draggingRow.groupId !== groupId) return; 

    if (draggingRow.index !== index) { 

      setDragOverRow({ groupId, index }); 

    } else { 

      setDragOverRow(null); 

    } 

  }; 

  

  const handleRowDrop = (e, groupId, index) => { 

    e.preventDefault(); 

    e.stopPropagation(); 

    if (!draggingRow || draggingRow.groupId !== groupId || draggingRow.index === index) { 

      setDraggingRow(null); 

      setDragOverRow(null); 

      return; 

    } 

  

    const newProjectData = [...projectData]; 

    const groupIndex = newProjectData.findIndex(g => g.id === groupId); 

    const newTasks = [...newProjectData[groupIndex].tasks]; 

  

    const [removed] = newTasks.splice(draggingRow.index, 1); 

    newTasks.splice(index, 0, removed); 

  

    newProjectData[groupIndex] = { ...newProjectData[groupIndex], tasks: newTasks }; 

  

    updateDataWithHistory(newProjectData); 

    setDraggingRow(null); 

    setDragOverRow(null); 

  }; 

  

  const handleRowDragEnd = () => { 

    setDraggingRow(null); 

    setDragOverRow(null); 

  }; 

  

  // --- HTML5 Phase Reordering Drag Logic --- 

  const handleGroupDragStart = (e, groupId) => { 

    if (dragState || draggingRow) { 

      e.preventDefault(); 

      return; 

    } 

    setDraggingGroup(groupId); 

  }; 

  

  const handleGroupDragOver = (e, groupId) => { 

    if (!draggingGroup) return; // Ignore if dragging a task 

    e.preventDefault(); 

    e.stopPropagation(); 

    if (draggingGroup !== groupId) { 

      setDragOverGroup(groupId); 

    } else { 

      setDragOverGroup(null); 

    } 

  }; 

  

  const handleGroupDrop = (e, groupId) => { 

    if (!draggingGroup) return; 

    e.preventDefault(); 

    e.stopPropagation(); 

     

    if (draggingGroup !== groupId) { 

      const newProjectData = [...projectData]; 

      const draggedIndex = newProjectData.findIndex(g => g.id === draggingGroup); 

      const targetIndex = newProjectData.findIndex(g => g.id === groupId); 

  

      const [removed] = newProjectData.splice(draggedIndex, 1); 

      newProjectData.splice(targetIndex, 0, removed); 

  

      updateDataWithHistory(newProjectData); 

    } 

  

    setDraggingGroup(null); 

    setDragOverGroup(null); 

  }; 

  

  const handleGroupDragEnd = () => { 

    setDraggingGroup(null); 

    setDragOverGroup(null); 

  }; 

  

  // --- Timeline Bar Drag and Drop Logic --- 

  const handleMouseDown = (e, task, groupId, action) => { 

    e.stopPropagation(); 

    e.preventDefault(); // Prevents HTML5 Row Drag from firing when interacting with timeline bar 

    const timelineContainer = e.currentTarget.closest('.flex-1.relative.h-10'); 

    if (!timelineContainer) return; 

    const rect = timelineContainer.getBoundingClientRect(); 

     

    setDragState({ 

      id: task.id, 

      groupId, 

      action, 

      startX: e.clientX, 

      initialStart: task.start, 

      initialEnd: task.end, 

      timelineWidth: rect.width, 

      hasMoved: false 

    }); 

    setLiveDrag({ start: task.start, end: task.end }); 

  }; 

  

  useEffect(() => { 

    if (!dragState) return; 

  

    const handleMouseMove = (e) => { 

      const ds = dragRef.current; 

      if (!ds) return; 

  

      const deltaX = e.clientX - ds.startX; 

      if (Math.abs(deltaX) > 3 && !ds.hasMoved) { 

        setDragState(prev => ({ ...prev, hasMoved: true })); 

      } 

  

      const deltaUnits = (deltaX / ds.timelineWidth) * TOTAL_UNITS; 

      let newStart = ds.initialStart; 

      let newEnd = ds.initialEnd; 

      const duration = ds.initialEnd - ds.initialStart; 

  

      if (ds.action === 'move') { 

        newStart = Math.max(0, Math.min(TOTAL_UNITS - duration, ds.initialStart + deltaUnits)); 

        newEnd = newStart + duration; 

      } else if (ds.action === 'right') { 

        newEnd = Math.min(TOTAL_UNITS, Math.max(newStart + 0.1, ds.initialEnd + deltaUnits)); 

      } else if (ds.action === 'left') { 

        newStart = Math.max(0, Math.min(newEnd - 0.1, ds.initialStart + deltaUnits)); 

      } 

  

      // Snap dynamically to 0.1 increments 

      newStart = Math.round(newStart * 10) / 10; 

      newEnd = Math.round(newEnd * 10) / 10; 

  

      setLiveDrag({ start: newStart, end: newEnd }); 

    }; 

  

    const handleMouseUp = (e) => { 

      const ds = dragRef.current; 

      const currentLive = liveDragRef.current; 

  

      if (ds && ds.hasMoved && currentLive) { 

        wasDraggedRef.current = true; 

        setTimeout(() => { wasDraggedRef.current = false; }, 100);  

  

        const oldData = projectDataRef.current; 

        const newData = oldData.map(group => { 

          if (group.id === ds.groupId) { 

            return { 

              ...group, 

              tasks: group.tasks.map(t => t.id === ds.id ? { ...t, start: currentLive.start, end: currentLive.end } : t) 

            }; 

          } 

          return group; 

        }); 

  

        // Push to history array, update data 

        setPastData(prev => [...prev, oldData]); 

        setProjectData(newData); 

        setFutureData([]); 

      } 

  

      setDragState(null); 

      setLiveDrag(null); 

    }; 

  

    window.addEventListener('mousemove', handleMouseMove); 

    window.addEventListener('mouseup', handleMouseUp); 

  

    return () => { 

      window.removeEventListener('mousemove', handleMouseMove); 

      window.removeEventListener('mouseup', handleMouseUp); 

    }; 

  }, [dragState !== null, TOTAL_UNITS]); 

  

  // --- CRUD Handlers --- 

  const handleSaveTask = (e) => { 

    e.preventDefault(); 

    const formData = new FormData(e.target); 

    const updatedTask = { 

      id: editingContext.task.id, 

      name: formData.get('name') || '', 

      owner: formData.get('owner') || '', 

      start: parseFloat(formData.get('start')), 

      end: parseFloat(formData.get('end')), 

      type: formData.get('type') || 'bar', 

      sites: formData.get('type') === 'phase' ? parseInt(formData.get('sites') || 0) : null, 

      users: formData.get('type') === 'phase' ? parseInt(formData.get('users') || 0) : null, 

      barLabel: formData.get('barLabel') || '', 

      color: formData.get('color') || '', 

      showLabelOnBar: formData.get('showLabelOnBar') === 'on', 

    }; 

  

    const newProjectData = projectData.map(group => { 

      if (group.id === editingContext.groupId) { 

        const taskExists = group.tasks.some(t => t.id === updatedTask.id); 

        if (taskExists) { 

          return { ...group, tasks: group.tasks.map(t => t.id === updatedTask.id ? updatedTask : t) }; 

        } else { 

          return { ...group, tasks: [...group.tasks, updatedTask] }; 

        } 

      } 

      return group; 

    }); 

  

    updateDataWithHistory(newProjectData); 

    setEditingContext(null); 

  }; 

  

  const handleDeleteTask = () => { 

    if (!window.confirm("Delete this task?")) return; 

    const newProjectData = projectData.map(group => { 

      if (group.id === editingContext.groupId) { 

        return { ...group, tasks: group.tasks.filter(t => t.id !== editingContext.task.id) }; 

      } 

      return group; 

    }); 

  

    updateDataWithHistory(newProjectData); 

    setEditingContext(null); 

  }; 

  

  const handleSaveGroup = (e) => { 

    e.preventDefault(); 

    const formData = new FormData(e.target); 

    const updatedGroup = { 

      ...editingGroup, 

      title: formData.get('title') || '', 

      color: formData.get('color') || '', 

    }; 

  

    let newProjectData; 

    const exists = projectData.some(g => g.id === updatedGroup.id); 

    if (exists) { 

      newProjectData = projectData.map(g => g.id === updatedGroup.id ? updatedGroup : g); 

    } else { 

      newProjectData = [...projectData, updatedGroup]; 

    } 

     

    updateDataWithHistory(newProjectData); 

    setExpandedGroups(prev => ({ ...prev, [updatedGroup.id]: true })); 

    setEditingGroup(null); 

  }; 

  

  const handleDeleteGroup = () => { 

    if (!window.confirm(`Delete the entire phase/group "${editingGroup.title}" and all its tasks?`)) return; 

    const newProjectData = projectData.filter(g => g.id !== editingGroup.id); 

    updateDataWithHistory(newProjectData); 

    setEditingGroup(null); 

  }; 

  

  // KPIs 

  const { totalSites, totalUsers } = useMemo(() => { 

    return projectData.reduce((acc, group) => { 

      group.tasks.forEach(task => { 

        if (task.type === 'phase') { 

          acc.totalSites += (Number(task.sites) || 0); 

          acc.totalUsers += (Number(task.users) || 0); 

        } 

      }); 

      return acc; 

    }, { totalSites: 0, totalUsers: 0 }); 

  }, [projectData]); 

  

  return ( 

    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-4 md:p-8 selection:bg-teal-100 overflow-x-auto relative print:bg-white print:p-0 print:m-0"> 

       

      {/* PDF Print Styles */} 

      <style>{` 

        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&display=swap'); 

         

        @keyframes float-genie { 

          0%, 100% { transform: translateY(0); } 

          50% { transform: translateY(-10px); } 

        } 

         

        @media print { 

          @page { size: landscape; margin: 0.4in; } 

          body {  

            -webkit-print-color-adjust: exact;  

            print-color-adjust: exact;  

            background-color: white !important;  

          } 

          .no-print { display: none !important; } 

          .print-expand {  

            overflow: visible !important;  

            min-width: 100% !important;  

          } 

          .print-expand-container { 

            overflow: visible !important; 

            box-shadow: none !important; 

            border-color: #e2e8f0 !important; 

          } 

          input { border: none !important; background: transparent !important; padding: 0 !important; } 

        } 

      `}</style> 

  

      <div className="mx-auto print-expand" style={{ width: '100%', maxWidth: Math.max(1400, 480 + timelineLength * 65) + 'px', minWidth: Math.max(1000, 480 + timelineLength * 65) + 'px' }}> 

         

        {/* --- Top Dashboard Header --- */} 

        <div className="flex items-start justify-between mb-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm print-expand-container print:border-none print:p-2 print:mb-4"> 

          <div className="flex-1 mr-8"> 

            <div className="flex items-start gap-4"> 

               

              {/* Customer Logo Area */} 

              <div className="flex flex-col gap-2"> 

                <div className={`flex-shrink-0 relative group mt-1 ${!logoUrl ? 'print:hidden' : ''}`}> 

                  <input  

                    type="file"  

                    accept="image/*"  

                    onChange={handleLogoUpload}  

                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 no-print"  

                    title="Upload Primary Logo" 

                  /> 

                  <div className={`w-16 h-16 rounded-xl flex flex-col items-center justify-center overflow-hidden transition-all print:border-none print:bg-transparent ${logoUrl ? 'bg-transparent group-hover:bg-slate-50 group-hover:shadow-sm' : 'bg-slate-50 border-2 border-dashed border-slate-300 group-hover:border-teal-400 group-hover:bg-teal-50 group-hover:shadow-md'}`}> 

                    {logoUrl ? ( 

                      <img src={logoUrl} alt="Logo 1" className="w-full h-full object-contain p-1.5" onError={() => setLogoUrl(null)} /> 

                    ) : ( 

                      <div className="flex flex-col items-center"> 

                         <ImagePlus className="w-5 h-5 text-slate-400 mb-1 group-hover:text-teal-500 transition-colors" /> 

                         <span className="text-[9px] font-bold text-slate-400 uppercase group-hover:text-teal-600 transition-colors">RC Logo</span> 

                      </div> 

                    )} 

                  </div> 

                </div> 

  

                <div className={`flex-shrink-0 relative group ${!logoUrl2 ? 'print:hidden' : ''}`}> 

                  <input  

                    type="file"  

                    accept="image/*"  

                    onChange={handleLogoUpload2}  

                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 no-print"  

                    title="Upload Secondary Logo" 

                  /> 

                  <div className={`w-16 h-16 rounded-xl flex flex-col items-center justify-center overflow-hidden transition-all print:border-none print:bg-transparent ${logoUrl2 ? 'bg-transparent group-hover:bg-slate-50 group-hover:shadow-sm' : 'bg-slate-50 border-2 border-dashed border-slate-300 group-hover:border-teal-400 group-hover:bg-teal-50 group-hover:shadow-md'}`}> 

                    {logoUrl2 ? ( 

                      <img src={logoUrl2} alt="Logo 2" className="w-full h-full object-contain p-1.5" onError={() => setLogoUrl2(null)} /> 

                    ) : ( 

                      <div className="flex flex-col items-center"> 

                         <ImagePlus className="w-5 h-5 text-slate-400 mb-1 group-hover:text-teal-500 transition-colors" /> 

                         <span className="text-[9px] font-bold text-slate-400 uppercase group-hover:text-teal-600 transition-colors">Cust Logo</span> 

                      </div> 

                    )} 

                  </div> 

                </div> 

              </div> 

  

              <div className="flex-1"> 

                <div className="flex items-center gap-3"> 

                  <input 

                    value={projectTitle} 

                    onChange={(e) => setProjectTitle(e.target.value)} 

                    className="text-3xl font-bold tracking-tighter text-blue-900 bg-transparent hover:bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 border border-transparent hover:border-slate-200 rounded px-2 py-1 outline-none transition-all w-full max-w-[500px]" 

                    placeholder="Enter Project Title" 

                  /> 

                </div> 

                 

                {/* Customer, Date & Quote Details */} 

                <div className="flex flex-col gap-1 mt-1 ml-2"> 

                  <div className="flex items-center gap-4"> 

                    <input  

                      value={customerName} 

                      onChange={(e) => setCustomerName(e.target.value)} 

                      placeholder="Enter Customer Name" 

                      className="text-sm font-medium text-slate-700 bg-transparent hover:bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 border border-transparent hover:border-slate-200 rounded px-1.5 py-0.5 outline-none transition-all w-[320px]" 

                    /> 

                    <input  

                      type={projectDate ? "date" : "text"} 

                      placeholder="Enter Date" 

                      onFocus={(e) => e.target.type = 'date'} 

                      onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }} 

                      value={projectDate} 

                      onChange={(e) => setProjectDate(e.target.value)} 

                      className="text-sm font-medium text-slate-700 bg-transparent hover:bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 border border-transparent hover:border-slate-200 rounded px-1.5 py-0.5 outline-none transition-all cursor-pointer w-48" 

                    /> 

                  </div> 

                  <div className="flex items-center gap-4"> 

                    <input  

                      value={clientPartnerName} 

                      onChange={(e) => setClientPartnerName(e.target.value)} 

                      placeholder="Enter CP Name" 

                      className="text-sm font-medium text-slate-700 bg-transparent hover:bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 border border-transparent hover:border-slate-200 rounded px-1.5 py-0.5 outline-none transition-all w-[320px]" 

                    /> 

                    <input  

                      value={psQuoteNumber} 

                      onChange={(e) => setPsQuoteNumber(e.target.value)} 

                      placeholder="Enter PS Quote Number" 

                      className="text-sm font-medium text-slate-700 bg-transparent hover:bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 border border-transparent hover:border-slate-200 rounded px-1.5 py-0.5 outline-none transition-all w-48 uppercase" 

                    /> 

                  </div> 

                </div> 

                 

                {/* Actions Row */} 

                <div className="flex items-center mt-3 ml-2"> 

                  <p className="text-xs text-slate-500 font-medium">Interactive Timeline Dashboard</p> 

                   

                  {/* Undo/Redo & Save PDF Controls */} 

                  <div className="flex gap-1 ml-4 border-l border-slate-300 pl-4 no-print items-center"> 

                    <button  

                      onClick={handleUndo}  

                      disabled={pastData.length === 0} 

                      className="p-1 text-slate-400 hover:text-teal-600 hover:bg-slate-100 rounded disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 transition-colors" 

                      title="Undo" 

                    > 

                      <Undo2 className="w-3.5 h-3.5" /> 

                    </button> 

                    <button  

                      onClick={handleRedo}  

                      disabled={futureData.length === 0} 

                      className="p-1 text-slate-400 hover:text-teal-600 hover:bg-slate-100 rounded disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 transition-colors" 

                      title="Redo" 

                    > 

                      <Redo2 className="w-3.5 h-3.5" /> 

                    </button> 

                    <div className="w-px h-3 bg-slate-300 mx-1.5"></div> 

  

                    <button  

                      onClick={handleReset} 

                      className="p-1 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors flex items-center gap-1.5 px-2 border border-transparent hover:border-red-100" 

                      title="Reset all tasks and phases to default" 

                    > 

                      <RotateCcw className="w-3.5 h-3.5" /> 

                      <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">Reset</span> 

                    </button> 

                     

                    <div className="w-px h-3 bg-slate-300 mx-1.5"></div> 

                     

                    {/* Hidden file input for opening saved projects */} 

                    <input type="file" accept=".json" ref={fileInputRef} onChange={handleImportProject} className="hidden" /> 

                     

                    <button  

                      onClick={() => fileInputRef.current.click()} 

                      className="p-1 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded transition-colors flex items-center gap-1.5 px-2 border border-transparent hover:border-teal-100" 

                      title="Open saved project file (.json)" 

                    > 

                      <Upload className="w-3.5 h-3.5" /> 

                      <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">Open</span> 

                    </button> 

  

                    <button  

                      onClick={handleExportProject} 

                      className="p-1 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded transition-colors flex items-center gap-1.5 px-2 border border-transparent hover:border-teal-100" 

                      title="Save project file (.json) to your computer" 

                    > 

                      <Save className="w-3.5 h-3.5" /> 

                      <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">Save</span> 

                    </button> 

  

                    <button  

                      onClick={handleSaveAsProject} 

                      className="p-1 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded transition-colors flex items-center gap-1.5 px-2 border border-transparent hover:border-teal-100" 

                      title="Save as a new .json file with custom name" 

                    > 

                      <Save className="w-3.5 h-3.5" /> 

                      <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">Save As</span> 

                    </button> 

  

                    <button  

                      onClick={() => window.print()} 

                      className="p-1 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors flex items-center gap-1.5 px-2 border border-transparent hover:border-indigo-100" 

                      title="Save as PDF (Tip: Enable 'Background Graphics' in print dialog)" 

                    > 

                      <Download className="w-3.5 h-3.5" /> 

                      <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">Save PDF</span> 

                    </button> 

                  </div> 

                </div> 

              </div> 

            </div> 

          </div> 

           

          <div className="flex gap-4 items-stretch"> 

            {/* Display Toggles */} 

            <div className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 flex flex-col justify-center items-center gap-2 min-w-[140px] no-print"> 

              <div className="flex items-center justify-between w-full bg-slate-200/50 p-1 rounded-lg"> 

                <button onClick={() => setTimelineLength(prev => Math.max(1, prev - 1))} className="w-6 h-5 flex items-center justify-center text-slate-500 hover:text-teal-600 hover:bg-white rounded shadow-sm transition-colors text-lg leading-none font-medium" title="Remove Column">-</button> 

                <span className="text-[10px] font-bold text-slate-600 uppercase px-1">{timelineLength} Cols</span> 

                <button onClick={() => setTimelineLength(prev => Math.min(60, prev + 1))} className="w-6 h-5 flex items-center justify-center text-slate-500 hover:text-teal-600 hover:bg-white rounded shadow-sm transition-colors text-lg leading-none font-medium" title="Add Column">+</button> 

              </div> 

              <div className="flex bg-slate-200/50 p-1 rounded-lg w-full"> 

                 <button onClick={() => setTimeScale('months')} className={`flex-1 px-2 py-1 text-[10px] uppercase font-bold rounded ${timeScale === 'months' ? 'bg-white shadow-sm text-teal-700' : 'text-slate-500'}`}>Months</button> 

                 <button onClick={() => setTimeScale('weeks')} className={`flex-1 px-2 py-1 text-[10px] uppercase font-bold rounded ${timeScale === 'weeks' ? 'bg-white shadow-sm text-teal-700' : 'text-slate-500'}`}>Weeks</button> 

              </div> 

              <div className="flex bg-slate-200/50 p-1 rounded-lg w-full"> 

                 <button onClick={() => setMetricType('sites')} className={`flex-1 px-2 py-1 text-[10px] uppercase font-bold rounded text-center ${metricType === 'sites' ? 'bg-white shadow-sm text-teal-700' : 'text-slate-500'}`}>Sites</button> 

                 <button onClick={() => setMetricType('users')} className={`flex-1 px-2 py-1 text-[10px] uppercase font-bold rounded text-center ${metricType === 'users' ? 'bg-white shadow-sm text-teal-700' : 'text-slate-500'}`}>Users</button> 

              </div> 

            </div> 

  

            <div className="bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 flex flex-col min-w-[150px] print-expand-container print:bg-slate-50"> 

              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1 mb-1.5">Key Metrics</span> 

              <div className="flex justify-between items-center gap-4"> 

                <span className="text-[10px] text-slate-500 font-semibold uppercase">Total Sites</span> 

                <span className="text-slate-900 font-bold text-sm">{totalSites.toLocaleString()}</span> 

              </div> 

              <div className="flex justify-between items-center gap-4 mt-0.5"> 

                <span className="text-[10px] text-slate-500 font-semibold uppercase">Total Users</span> 

                <span className="text-slate-900 font-bold text-sm">{totalUsers.toLocaleString()}</span> 

              </div> 

              <div className="flex justify-between items-center gap-4 mt-0.5"> 

                <span className="text-[10px] text-slate-500 font-semibold uppercase">Timeline</span> 

                <span className="text-slate-900 font-bold text-sm">{timelineLength} {timeScale === 'months' ? 'Mo' : 'Wk'}</span> 

              </div> 

            </div> 

             

            <div className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 flex flex-col justify-center items-center no-print"> 

              <div className="flex bg-slate-200/50 p-1 rounded-lg w-full h-full flex-col justify-center"> 

                 <button onClick={() => setBarStyle('2D')} className={`flex-1 px-2 py-1 text-[10px] uppercase font-bold rounded text-center ${barStyle === '2D' ? 'bg-white shadow-sm text-teal-700' : 'text-slate-500'}`}>2D</button> 

                 <button onClick={() => setBarStyle('3D')} className={`flex-1 px-2 py-1 text-[10px] uppercase font-bold rounded text-center mt-1 ${barStyle === '3D' ? 'bg-white shadow-sm text-teal-700' : 'text-slate-500'}`}>3D</button> 

              </div> 

            </div> 

          </div> 

        </div> 

  

        {/* --- Gantt Chart Container --- */} 

        <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden flex flex-col print-expand-container"> 

           

          {/* Timeline Header */} 

          <div className="flex items-center border-b border-slate-200 bg-slate-50/80 sticky top-0 z-10 text-xs uppercase tracking-wider font-semibold text-slate-500 print:bg-slate-50 print:relative"> 

            <div className="w-[480px] flex-shrink-0 flex items-center p-4 pl-6 border-r border-slate-200"> 

              <div className="flex-1">Task Name</div> 

              <div className="w-36 text-center">Owner</div> 

              <div className="w-16 text-center">{metricType === 'sites' ? 'Sites' : 'Users'}</div> 

            </div> 

             

            <div className="flex-1 flex relative"> 

              {TIME_UNITS.map((unit, idx) => ( 

                <div key={idx} className="flex-1 p-4 text-center border-r border-slate-300 last:border-r-0 relative min-w-[50px]"> 

                  {unit} 

                </div> 

              ))} 

            </div> 

          </div> 

  

          {/* Gantt Body */} 

          <div className="flex flex-col relative pb-8 min-h-[500px]"> 

             

            {/* Watermark Background */} 

            {watermarkUrl && ( 

              <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.04] print:opacity-[0.03]"> 

                <img  

                  src={watermarkUrl}  

                  alt="Watermark"  

                  className="w-[600px] h-[600px] object-contain grayscale" 

                  onError={() => setWatermarkUrl(null)}  

                /> 

              </div> 

            )} 

  

            <div className="absolute inset-y-0 left-[480px] right-0 flex pointer-events-none z-0"> 

              {TIME_UNITS.map((_, idx) => ( 

                <div key={idx} className="flex-1 border-r border-slate-300 border-solid min-w-[50px] relative"> 

                  {/* Weekly sub-divisions for Months view */} 

                  {timeScale === 'months' && ( 

                    <> 

                      <div className="absolute top-0 bottom-0 left-[25%] w-px border-l-[1.5px] border-blue-300 border-dotted opacity-60"></div> 

                      <div className="absolute top-0 bottom-0 left-[50%] w-px border-l-[1.5px] border-blue-300 border-dotted opacity-60"></div> 

                      <div className="absolute top-0 bottom-0 left-[75%] w-px border-l-[1.5px] border-blue-300 border-dotted opacity-60"></div> 

                    </> 

                  )} 

                </div> 

              ))} 

            </div> 

  

            <div className="relative z-10"> 

              {projectData.map((group) => { 

                const isDragOverGroup = dragOverGroup === group.id; 

                const isBeingDraggedGroup = draggingGroup === group.id; 

  

                let groupDropClass = ""; 

                if (isDragOverGroup) { 

                  const draggedIdx = projectData.findIndex(g => g.id === draggingGroup); 

                  const targetIdx = projectData.findIndex(g => g.id === group.id); 

                  groupDropClass = draggedIdx < targetIdx ? "border-b-[3px] border-b-teal-500" : "border-t-[3px] border-t-teal-500"; 

                } 

  

                return ( 

                <div  

                  key={group.id}  

                  className={`border-b border-slate-200 last:border-b-0 group/header transition-all ${isBeingDraggedGroup ? 'opacity-40 bg-slate-100' : ''} ${groupDropClass}`} 

                  onDragOver={(e) => handleGroupDragOver(e, group.id)} 

                  onDrop={(e) => handleGroupDrop(e, group.id)} 

                > 

                   

                  {/* Group Header */} 

                  <div  

                    className="flex items-center bg-slate-50/80 hover:bg-slate-100 transition-colors print:bg-slate-50" 

                    draggable 

                    onDragStart={(e) => handleGroupDragStart(e, group.id)} 

                    onDragEnd={handleGroupDragEnd} 

                  > 

                    <div  

                      className="w-[480px] flex-shrink-0 flex items-center p-3 pl-4 border-r border-slate-200 cursor-pointer" 

                      onClick={() => toggleGroup(group.id)} 

                    > 

                      <div className="flex-1 flex items-center gap-2 text-slate-800 font-semibold"> 

                        <div  

                          className="cursor-grab active:cursor-grabbing text-slate-300 hover:text-teal-600 transition-colors no-print mr-1"  

                          title="Drag to reorder phase" 

                          onClick={(e) => e.stopPropagation()} 

                        > 

                          <GripVertical className="w-4 h-4" /> 

                        </div> 

                        {expandedGroups[group.id] ?  

                          <ChevronDown className="w-4 h-4 text-slate-400 no-print" /> :  

                          <ChevronRight className="w-4 h-4 text-slate-400 no-print" /> 

                        } 

                        <span className={`p-1.5 rounded-lg bg-white border border-slate-200 shadow-sm print:shadow-none ${group.color.replace('bg-', 'text-')}`}> 

                          {getIconComponent(group.icon)} 

                        </span> 

                        {group.title} 

                      </div> 

                    </div> 

                    {/* Timeline side of Group Header - With Action Buttons */} 

                    <div className="flex-1 flex justify-end px-4 gap-2 opacity-0 group-hover/header:opacity-100 transition-opacity no-print"> 

                       <button  

                         onClick={(e) => { 

                           e.stopPropagation(); 

                           setEditingGroup(group); 

                         }} 

                         className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600 bg-white border border-slate-200 px-2 py-1 rounded shadow-sm transition-colors" 

                       > 

                         <Edit3 className="w-3 h-3" /> Edit Phase 

                       </button> 

                       <button  

                         onClick={(e) => { 

                           e.stopPropagation(); 

                           if (window.confirm(`Delete the entire phase "${group.title}" and all its tasks?`)) { 

                             const newProjectData = projectData.filter(g => g.id !== group.id); 

                             updateDataWithHistory(newProjectData); 

                           } 

                         }} 

                         className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600 bg-white border border-slate-200 px-2 py-1 rounded shadow-sm transition-colors" 

                         title="Delete Phase" 

                       > 

                         <Trash2 className="w-3 h-3" /> Delete Phase 

                       </button> 

                       <button  

                         onClick={() => { 

                           setEditingContext({  

                             groupId: group.id,  

                             task: { id: Date.now().toString(), name: 'New Task', owner: 'RC & Customer', start: 0, end: 1, type: 'bar' }  

                           }); 

                           setSelectedTaskType('bar'); 

                         }} 

                         className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-teal-600 bg-white border border-slate-200 px-2 py-1 rounded shadow-sm transition-colors" 

                       > 

                         <Plus className="w-3 h-3" /> Add Task 

                       </button> 

                    </div> 

                  </div> 

  

                  {/* Tasks */} 

                  {expandedGroups[group.id] && ( 

                    <div className="flex flex-col"> 

                      {group.tasks.map((task, index) => { 

                        const isDragging = dragState?.id === task.id; 

                        const currentStart = isDragging && liveDrag ? liveDrag.start : task.start; 

                        const currentEnd = isDragging && liveDrag ? liveDrag.end : task.end; 

  

                        // Calculate visual drop indicator line 

                        const isDropTarget = dragOverRow?.groupId === group.id && dragOverRow?.index === index; 

                        const isBeingDragged = draggingRow?.groupId === group.id && draggingRow?.index === index; 

                        const dropIndicatorClass = isDropTarget 

                          ? (draggingRow?.index < index ? 'border-b-2 border-b-teal-500' : 'border-t-2 border-t-teal-500') 

                          : 'border-t border-slate-100'; 

  

                        return ( 

                          <div  

                            key={task.id}  

                            draggable 

                            onDragStart={(e) => handleRowDragStart(e, group.id, index)} 

                            onDragOver={(e) => handleRowDragOver(e, group.id, index)} 

                            onDrop={(e) => handleRowDrop(e, group.id, index)} 

                            onDragEnd={handleRowDragEnd} 

                            onClick={() => { 

                              if (wasDraggedRef.current) return; 

                              setEditingContext({ groupId: group.id, task }); 

                              setSelectedTaskType(task.type); 

                            }} 

                            className={`flex items-center hover:bg-slate-50 transition-all group relative cursor-pointer hover:ring-2 hover:ring-inset hover:ring-teal-400/30 print:hover:ring-0 print:hover:bg-transparent ${dropIndicatorClass} ${isBeingDragged ? 'opacity-40 bg-slate-100' : ''}`} 

                          > 

                            <div className="w-[480px] flex-shrink-0 flex items-center p-2.5 pl-6 border-r border-slate-200"> 

                              <div className="cursor-grab active:cursor-grabbing mr-3 text-slate-300 hover:text-teal-600 transition-colors no-print" title="Drag to reorder task"> 

                                <GripVertical className="w-4 h-4" /> 

                              </div> 

                              <div className="flex-1 text-sm text-slate-600 truncate pr-4 group-hover:text-teal-700 transition-colors print:text-slate-800"> 

                                {task.name} 

                              </div> 

                              <div className="w-36 flex justify-center"> 

                                <OwnerAvatar owner={task.owner} /> 

                              </div> 

                              <div className="w-16 text-center text-xs text-slate-500 font-medium"> 

                                {task.type === 'phase' && task.sites !== undefined && task.sites !== null ? (metricType === 'sites' ? task.sites : task.users) : ''} 

                              </div> 

                            </div> 

  

                            <div className="flex-1 relative h-10"> 

                              <div  

                                onMouseDown={(e) => handleMouseDown(e, task, group.id, 'move')} 

                                title="Drag to move, click to edit" 

                                className={`absolute top-1/2 -translate-y-1/2 h-5 rounded-full flex items-center group-hover:brightness-110 cursor-grab active:cursor-grabbing ${isDragging ? 'transition-none z-20 shadow-2xl brightness-110' : 'transition-all duration-300'} ${task.color || group.color} ${barStyle === '3D' ? 'shadow-[0_4px_6px_rgba(0,0,0,0.3),inset_0_2px_3px_rgba(255,255,255,0.4),inset_0_-2px_3px_rgba(0,0,0,0.3)] bg-gradient-to-b from-white/20 via-transparent to-black/20 border-t border-white/40 border-b border-black/30 group-hover:shadow-[0_6px_12px_rgba(0,0,0,0.35),inset_0_2px_3px_rgba(255,255,255,0.5),inset_0_-2px_3px_rgba(0,0,0,0.35)] print:shadow-none' : 'print:shadow-none'}`} 

                                style={{ 

                                  left: `${(currentStart / TOTAL_UNITS) * 100}%`, 

                                  width: task.type === 'milestone'  

                                    ? '24px'  

                                    : `${Math.max(0, ((currentEnd - currentStart) / TOTAL_UNITS) * 100)}%`, 

                                  ...(task.type === 'milestone' ? { borderRadius: '6px', height: '24px', justifyContent: 'center' } : { paddingLeft: '8px' }) 

                                }} 

                              > 

                                {/* Left Resize Handle */} 

                                {task.type !== 'milestone' && ( 

                                  <div  

                                    className="absolute left-0 top-0 bottom-0 w-3 cursor-ew-resize opacity-0 hover:opacity-100 bg-white/40 rounded-l-full z-10 no-print" 

                                    onMouseDown={(e) => handleMouseDown(e, task, group.id, 'left')} 

                                    title="Drag to resize start" 

                                  /> 

                                )} 

  

                                {/* Label Content */} 

                                {task.type === 'milestone' && task.showLabelOnBar !== false && ( 

                                  <span className="text-[10px] font-bold text-white shadow-sm print:shadow-none pointer-events-none">{task.barLabel || 'M'}</span> 

                                )} 

                                {task.type === 'phase' && task.showLabelOnBar !== false && ( 

                                  <span className="text-[10px] font-bold text-white/90 truncate px-2 drop-shadow-md print:drop-shadow-none pointer-events-none"> 

                                    {task.barLabel ? task.barLabel : `${task.name.split('-')[0].trim()} (${metricType === 'sites' ? (task.sites || 0) + ' Sites' : (task.users || 0) + ' Users'})`} 

                                  </span> 

                                )} 

                                {task.type === 'bar' && task.showLabelOnBar !== false && ( 

                                  <span className="text-[10px] font-bold text-white/90 truncate px-2 drop-shadow-md print:drop-shadow-none pointer-events-none"> 

                                    {task.barLabel || task.name} 

                                  </span> 

                                )} 

  

                                {/* Right Resize Handle */} 

                                {task.type !== 'milestone' && ( 

                                  <div  

                                    className="absolute right-0 top-0 bottom-0 w-3 cursor-ew-resize opacity-0 hover:opacity-100 bg-white/40 rounded-r-full z-10 no-print" 

                                    onMouseDown={(e) => handleMouseDown(e, task, group.id, 'right')} 

                                    title="Drag to resize end" 

                                  /> 

                                )} 

                              </div> 

                            </div> 

                          </div> 

                        ); 

                      })} 

                      {group.tasks.length === 0 && ( 

                        <div className="text-center py-4 text-sm text-slate-400 border-t border-slate-100 flex flex-col items-center gap-2"> 

                          <p>No tasks yet.</p> 

                        </div> 

                      )} 

                    </div> 

                  )} 

                </div> 

              )})} 

            </div> 

  

            {/* Add New Phase Button */} 

            <div className="relative z-10 p-4 border-t border-slate-200 bg-slate-50 flex justify-center no-print"> 

               <button  

                 onClick={() => setEditingGroup({ 

                   id: 'group_' + Date.now().toString(), 

                   title: 'New Phase / Group', 

                   icon: 'activity', 

                   color: 'bg-teal-500', 

                   tasks: [] 

                 })} 

                 className="flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-4 py-2 rounded-lg shadow-sm transition-colors" 

               > 

                 <Plus className="w-4 h-4" /> Add New Phase / Group 

               </button> 

            </div> 

  

          </div> 

        </div> 

  

        {/* Custom Footer */} 

        <div className="mt-8 text-center text-[11px] font-bold tracking-widest text-slate-400/80 uppercase pb-4 print:mt-6 print:text-slate-400 select-none pointer-events-none"> 

          Developed by L. Lukasik <span className="mx-2 opacity-50">|</span> <span className="text-slate-400/60">For Conceptual Use Only</span> 

        </div> 

      </div> 

  

      {/* --- Edit Task Modal --- */} 

      {editingContext && ( 

        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm no-print"> 

          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 animate-in fade-in zoom-in duration-200"> 

            <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50"> 

              <h3 className="font-bold text-slate-800"> 

                {editingContext.task.id.length > 10 ? 'Add New Task' : 'Edit Task'} 

              </h3> 

              <button  

                onClick={() => setEditingContext(null)} 

                className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-200 transition-colors" 

              > 

                <X className="w-5 h-5" /> 

              </button> 

            </div> 

             

            <form onSubmit={handleSaveTask} className="p-5 space-y-4"> 

              <div> 

                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Task Name</label> 

                <input  

                  name="name"  

                  defaultValue={editingContext.task.name}  

                  required  

                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" 

                /> 

              </div> 

  

              <div className="grid grid-cols-2 gap-4"> 

                <div> 

                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Owner</label> 

                  <input  

                    name="owner"  

                    defaultValue={editingContext.task.owner}  

                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" 

                  /> 

                </div> 

                <div> 

                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Task Type</label> 

                  <select  

                    name="type"  

                    value={selectedTaskType} 

                    onChange={(e) => setSelectedTaskType(e.target.value)} 

                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-white" 

                  > 

                    <option value="bar">Standard Bar</option> 

                    <option value="milestone">Milestone</option> 

                    <option value="phase">Phase (Count {metricType === 'sites' ? 'Sites' : 'Users'})</option> 

                  </select> 

                </div> 

              </div> 

  

              <div className="grid grid-cols-2 gap-4"> 

                <div> 

                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Bar Label (Optional)</label> 

                  <input  

                    name="barLabel"  

                    defaultValue={editingContext.task.barLabel || ''}  

                    placeholder="e.g. V1.0, Final" 

                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" 

                  /> 

                  <div className="flex items-center gap-2 mt-2 pl-1"> 

                    <input  

                      type="checkbox"  

                      id="showLabelOnBar"  

                      name="showLabelOnBar"  

                      defaultChecked={editingContext.task.showLabelOnBar !== false} 

                      className="rounded text-teal-600 focus:ring-teal-500 w-3.5 h-3.5 cursor-pointer" 

                    /> 

                    <label htmlFor="showLabelOnBar" className="text-[11px] font-semibold text-slate-500 cursor-pointer">Show on timeline bar</label> 

                  </div> 

                </div> 

                <div> 

                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Task Color (Override)</label> 

                  <select  

                    name="color"  

                    defaultValue={editingContext.task.color || ''} 

                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-white" 

                  > 

                    <option value="">Default (Group Color)</option> 

                    <option value="bg-blue-500">Blue</option> 

                    <option value="bg-teal-500">Teal</option> 

                    <option value="bg-cyan-500">Cyan</option> 

                    <option value="bg-indigo-400">Indigo</option> 

                    <option value="bg-emerald-500">Emerald</option> 

                    <option value="bg-sky-500">Sky</option> 

                    <option value="bg-purple-500">Purple</option> 

                    <option value="bg-rose-500">Rose</option> 

                    <option value="bg-amber-500">Amber</option> 

                    <option value="bg-slate-500">Slate</option> 

                  </select> 

                </div> 

              </div> 

  

              <div className="grid grid-cols-2 gap-4"> 

                <div> 

                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Start</label> 

                  <input  

                    name="start"  

                    type="number"  

                    step="0.1"  

                    min="0"  

                    max={TOTAL_UNITS} 

                    defaultValue={editingContext.task.start}  

                    required 

                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" 

                  /> 

                </div> 

                <div> 

                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">End</label> 

                  <input  

                    name="end"  

                    type="number"  

                    step="0.1"  

                    min="0"  

                    max={TOTAL_UNITS} 

                    defaultValue={editingContext.task.end}  

                    required 

                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" 

                  /> 

                </div> 

              </div> 

  

              {selectedTaskType === 'phase' && ( 

                <div className="grid grid-cols-2 gap-4"> 

                  <div> 

                     <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Sites</label> 

                     <input  

                        name="sites"  

                        type="number"  

                        defaultValue={editingContext.task.sites || ''}  

                        placeholder="E.g. 250" 

                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-400" 

                      /> 

                  </div> 

                  <div> 

                     <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Users</label> 

                     <input  

                        name="users"  

                        type="number"  

                        defaultValue={editingContext.task.users || ''}  

                        placeholder="E.g. 1500" 

                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-400" 

                      /> 

                  </div> 

                </div> 

              )} 

  

              <div className="flex justify-between items-center pt-4 border-t border-slate-100 mt-6"> 

                <button  

                  type="button"  

                  onClick={handleDeleteTask} 

                  className="text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg text-sm font-medium transition-colors" 

                > 

                  Delete Task 

                </button> 

                <div className="flex gap-2"> 

                  <button  

                    type="button"  

                    onClick={() => setEditingContext(null)} 

                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors" 

                  > 

                    Cancel 

                  </button> 

                  <button  

                    type="submit" 

                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm" 

                  > 

                    <Save className="w-4 h-4" /> Save Changes 

                  </button> 

                </div> 

              </div> 

            </form> 

          </div> 

        </div> 

      )} 

  

      {/* --- Edit Group/Phase Modal --- */} 

      {editingGroup && ( 

        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm no-print"> 

          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 animate-in fade-in zoom-in duration-200"> 

            <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50"> 

              <h3 className="font-bold text-slate-800"> 

                {editingGroup.id.startsWith('group_') ? 'Add New Phase' : 'Edit Phase'} 

              </h3> 

              <button  

                onClick={() => setEditingGroup(null)} 

                className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-200 transition-colors" 

              > 

                <X className="w-5 h-5" /> 

              </button> 

            </div> 

             

            <form onSubmit={handleSaveGroup} className="p-5 space-y-4"> 

              <div> 

                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Phase / Group Title</label> 

                <input  

                  name="title"  

                  defaultValue={editingGroup.title}  

                  required  

                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" 

                /> 

              </div> 

  

              <div> 

                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Theme Color</label> 

                <select  

                  name="color"  

                  defaultValue={editingGroup.color} 

                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-white" 

                > 

                  <option value="bg-blue-500">Blue</option> 

                  <option value="bg-teal-500">Teal</option> 

                  <option value="bg-cyan-500">Cyan</option> 

                  <option value="bg-indigo-400">Indigo</option> 

                  <option value="bg-emerald-500">Emerald</option> 

                  <option value="bg-sky-500">Sky</option> 

                  <option value="bg-purple-500">Purple</option> 

                  <option value="bg-rose-500">Rose</option> 

                  <option value="bg-amber-500">Amber</option> 

                </select> 

              </div> 

  

              <div className="flex justify-between items-center pt-4 border-t border-slate-100 mt-6"> 

                {!editingGroup.id.startsWith('group_') ? ( 

                  <button  

                    type="button"  

                    onClick={handleDeleteGroup} 

                    className="text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1" 

                  > 

                    <Trash2 className="w-4 h-4" /> Delete Phase 

                  </button> 

                ) : <div></div>} 

                <div className="flex gap-2"> 

                  <button  

                    type="button"  

                    onClick={() => setEditingGroup(null)} 

                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors" 

                  > 

                    Cancel 

                  </button> 

                  <button  

                    type="submit" 

                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm" 

                  > 

                    <Save className="w-4 h-4" /> Save Phase 

                  </button> 

                </div> 

              </div> 

            </form> 

          </div> 

        </div> 

      )} 

  

      {/* --- Fun Floating Genie Mascot --- */} 

      <div className="fixed bottom-8 right-8 z-40 flex flex-col items-end gap-3 no-print group pointer-events-auto"> 

        {/* Speech Bubble */} 

        <div className="bg-white px-5 py-3 rounded-2xl rounded-br-none shadow-xl border border-teal-100 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 text-sm font-bold text-slate-600 pointer-events-none mr-6 min-w-[220px] text-center"> 

          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500 transition-all duration-300"> 

            {GENIE_MESSAGES[genieMessageIndex]} 

          </span> 

          <div className="text-[9px] font-normal text-slate-400 mt-1 uppercase tracking-widest">(Click me!)</div> 

        </div> 

         

        {/* Mascot Image */} 

        <div  

          onClick={handleGenieClick} 

          className={`relative cursor-pointer mr-3 transition-transform duration-500 ${isGenieSpinning ? 'rotate-[360deg] scale-110' : 'hover:-translate-y-3 hover:rotate-6'}`} 

          style={{ animation: !isGenieSpinning ? 'float-genie 3s ease-in-out infinite' : 'none' }} 

        > 

          <div className="w-24 h-24 bg-sky-50 rounded-full shadow-[0_8px_16px_rgba(0,0,0,0.15)] border-[4px] border-white flex items-center justify-center overflow-hidden group-hover:shadow-[0_0_35px_rgba(20,184,166,0.6)] group-hover:border-teal-50 transition-all duration-300 relative"> 

             {/* Fun Custom Cartoon Genie SVG */} 

             <div className="absolute inset-0 flex items-center justify-center pt-2"> 

               <svg viewBox="0 0 100 100" className="w-[110%] h-[110%] drop-shadow-md"> 

                 <defs> 

                   <linearGradient id="smoke" x1="0%" y1="100%" x2="100%" y2="0%"> 

                     <stop offset="0%" stopColor="#6366f1" /> 

                     <stop offset="100%" stopColor="#0ea5e9" /> 

                   </linearGradient> 

                   <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%"> 

                     <stop offset="0%" stopColor="#fde047" /> 

                     <stop offset="100%" stopColor="#eab308" /> 

                   </linearGradient> 

                   <linearGradient id="skin" x1="0%" y1="0%" x2="100%" y2="100%"> 

                     <stop offset="0%" stopColor="#38bdf8" /> 

                     <stop offset="100%" stopColor="#0284c7" /> 

                   </linearGradient> 

                 </defs> 

                 {/* Smoke Tail */} 

                 <path d="M 50 80 C 50 100, 20 95, 30 75 C 35 65, 45 70, 50 70" fill="none" stroke="url(#smoke)" strokeWidth="12" strokeLinecap="round" /> 

                  

                 {/* Muscular Torso */} 

                 <path d="M 25 45 Q 50 38 75 45 L 65 75 L 35 75 Z" fill="url(#skin)" /> 

                  

                 {/* Pecs & Abs Definition */} 

                 <path d="M 33 50 Q 50 58 67 50" fill="none" stroke="#0369a1" strokeWidth="1.5" strokeLinecap="round"/> 

                 <path d="M 50 54 L 50 72" fill="none" stroke="#0369a1" strokeWidth="1.5" strokeLinecap="round"/> 

                 <path d="M 40 60 Q 50 63 60 60" fill="none" stroke="#0369a1" strokeWidth="1" strokeLinecap="round"/> 

                 <path d="M 42 66 Q 50 68 58 66" fill="none" stroke="#0369a1" strokeWidth="1" strokeLinecap="round"/> 

  

                 {/* Sleek Professional Vest */} 

                 <path d="M 23 45 L 35 75 L 29 75 L 18 48 Z" fill="#1e293b" /> 

                 <path d="M 77 45 L 65 75 L 71 75 L 82 48 Z" fill="#1e293b" /> 

                 <path d="M 35 75 L 23 45" fill="none" stroke="url(#gold)" strokeWidth="1.5" /> 

                 <path d="M 65 75 L 77 45" fill="none" stroke="url(#gold)" strokeWidth="1.5" /> 

  

                 {/* Professional Sash/Belt */} 

                 <path d="M 32 72 Q 50 78 68 72 L 64 80 Q 50 84 36 80 Z" fill="#991b1b" /> 

                 <path d="M 32 72 Q 50 78 68 72" fill="none" stroke="url(#gold)" strokeWidth="1.5" /> 

                 <path d="M 36 80 Q 50 84 64 80" fill="none" stroke="url(#gold)" strokeWidth="1.5" /> 

  

                 {/* Crossed Muscular Arms */} 

                 {/* Left Arm */} 

                 <path d="M 20 45 Q 10 58 28 65 Q 45 70 60 55" fill="url(#skin)" stroke="#0369a1" strokeWidth="1.5" strokeLinecap="round" /> 

                 {/* Right Arm */} 

                 <path d="M 80 45 Q 90 58 72 65 Q 55 70 40 55" fill="url(#skin)" stroke="#0369a1" strokeWidth="1.5" strokeLinecap="round" /> 

                  

                 {/* Strong Neck */} 

                 <path d="M 42 30 L 58 30 L 56 42 L 44 42 Z" fill="url(#skin)" /> 

                  

                 {/* Head with Strong Jawline */} 

                 <path d="M 36 20 C 36 5, 64 5, 64 20 L 62 30 Q 50 40 38 30 Z" fill="url(#skin)" /> 

  

                 {/* Ears */} 

                 <polygon points="36,22 31,18 34,26" fill="url(#skin)" stroke="#0369a1" strokeWidth="0.5" /> 

                 <polygon points="64,22 69,18 66,26" fill="url(#skin)" stroke="#0369a1" strokeWidth="0.5" /> 

                  

                 {/* Confident Eyebrows */} 

                 <path d="M 40 18 L 47 19" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" /> 

                 <path d="M 60 18 L 53 19" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" /> 

                  

                 {/* Intense Eyes */} 

                 <circle cx="44" cy="22" r="2.5" fill="white" /> 

                 <circle cx="56" cy="22" r="2.5" fill="white" /> 

                 <circle cx="44" cy="22" r="1.2" fill="#0f172a" /> 

                 <circle cx="56" cy="22" r="1.2" fill="#0f172a" /> 

                  

                 {/* Nose */} 

                 <path d="M 50 22 L 50 27 L 53 27" fill="none" stroke="#0369a1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /> 

                  

                 {/* Confident Smirk */} 

                 <path d="M 45 31 Q 50 33 56 30" fill="none" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" /> 

                  

                 {/* Clean Goatee */} 

                 <path d="M 46 34 L 54 34 L 50 39 Z" fill="#0f172a" /> 

  

                 {/* Sleek Professional Turban */} 

                 <path d="M 34 14 Q 50 6 66 14 Q 68 18 64 20 Q 50 14 36 20 Q 32 18 34 14 Z" fill="#1e293b" /> 

                 <path d="M 37 17 Q 50 11 63 17" fill="none" stroke="url(#gold)" strokeWidth="1.5" /> 

                 {/* Turban Jewel */} 

                 <polygon points="50,10 47,14 50,18 53,14" fill="url(#gold)" /> 

                 <circle cx="50" cy="14" r="1.5" fill="#0ea5e9" /> 

               </svg> 

             </div> 

          </div> 

          {/* Magic sparkles */} 

          <div className="absolute -top-3 -right-3 text-amber-400 opacity-0 group-hover:opacity-100 animate-bounce text-2xl pointer-events-none">✨</div> 

          <div className="absolute top-8 -left-5 text-teal-400 opacity-0 group-hover:opacity-100 animate-[bounce_2s_infinite] text-lg pointer-events-none">✨</div> 

          <div className="absolute bottom-0 -right-4 text-blue-400 opacity-0 group-hover:opacity-100 animate-[bounce_1.5s_infinite] text-base pointer-events-none">✨</div> 

        </div> 

      </div> 

  

    </div> 

  ); 

} 