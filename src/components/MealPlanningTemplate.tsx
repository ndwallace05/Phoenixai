'use client';

import React, { useState } from 'react';
import { ChevronLeft, Plus, Check, Calendar } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  due: string;
  completed: boolean;
  selected: boolean;
}

interface MealPlanningTemplateProps {
  setView: (view: string) => void;
}

const MealPlanningTemplate = ({ setView }: MealPlanningTemplateProps) => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Create Meal Plan', due: 'Day of event', completed: false, selected: false },
    { id: '2', title: 'Fresh fruits and vegetables', due: 'Day of event', completed: false, selected: false },
    { id: '3', title: 'Milk, bread and more', due: 'Day of event', completed: false, selected: false },
    { id: '4', title: 'Bulk - grains, oils, pasta and cereals', due: 'Day of event', completed: false, selected: false },
    { id: '5', title: 'Toiletries and Home stuff', due: 'Day of event', completed: false, selected: false },
    { id: '6', title: 'Pay vendors', due: 'Day of event', completed: false, selected: false },
  ]);
  
  const [showReminderPopup, setShowReminderPopup] = useState(false);
  const [selectedTaskForReminder, setSelectedTaskForReminder] = useState<Task | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [newItemTitle, setNewItemTitle] = useState('');
  
  const eventDate = new Date('2025-08-19');
  const today = new Date();
  const weeksToGo = Math.ceil((eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 7));
  
  const toggleTaskSelection = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, selected: !task.selected } : task
    ));
  };
  
  const toggleSelectAll = () => {
    const allSelected = tasks.every(task => task.selected);
    setTasks(tasks.map(task => ({ ...task, selected: !allSelected })));
  };
  
  const openReminderPopup = (task: Task) => {
    setSelectedTaskForReminder(task);
    setShowReminderPopup(true);
  };
  
  const closeReminderPopup = () => {
    setShowReminderPopup(false);
    setSelectedTaskForReminder(null);
  };
  
  const selectReminderOption = (option: string) => {
    if (selectedTaskForReminder) {
      setTasks(tasks.map(task => 
        task.id === selectedTaskForReminder.id 
          ? { ...task, due: option === 'Custom' ? 'Custom (19 Aug 2025)' : option }
          : task
      ));
    }
    closeReminderPopup();
  };
  
  const openCalendar = () => {
    setShowCalendar(true);
  };
  
  const closeCalendar = () => {
    setShowCalendar(false);
  };
  
  const addNewItem = () => {
    if (newItemTitle.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        title: newItemTitle.trim(),
        due: 'Day of event',
        completed: false,
        selected: false,
      };
      setTasks([...tasks, newTask]);
      setNewItemTitle('');
    }
  };
  
  const scheduleTasks = () => {
    // Simulate scheduling tasks
    setTasks(tasks.map(task => ({ ...task, completed: true })));
    setShowSuccessMessage(true);
    
    setTimeout(() => {
      setShowSuccessMessage(false);
      setView('Home');
    }, 3000);
  };
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };
  
  const allSelected = tasks.every(task => task.selected);
  const selectedCount = tasks.filter(task => task.selected).length;
  
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center">
        <button onClick={() => setView('Templates')} className="p-2 rounded-full hover:bg-gray-100">
          <ChevronLeft size={24} className="text-gray-700"/>
        </button>
        <h1 className="flex-grow text-center font-bold text-xl text-gray-800">Meal and Home Planning</h1>
        <div className="w-8"></div>
      </header>
      
      {/* Date Info */}
      <div className="px-4 py-3 bg-orange-50">
        <p className="text-center text-gray-700 font-medium">
          {formatDate(eventDate)} ({weeksToGo} week{weeksToGo !== 1 ? 's' : ''} to go)
        </p>
      </div>
      
      {/* Main Content */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Your Get-Started Checklist</h2>
        
        {/* Select All Button */}
        <div className="flex justify-end mb-4">
          <button 
            onClick={toggleSelectAll}
            className="text-orange-600 font-medium text-sm hover:text-orange-700"
          >
            Select All
          </button>
        </div>
        
        {/* Task List */}
        <div className="space-y-3 mb-6">
          {tasks.map((task) => (
            <div 
              key={task.id}
              className={`bg-white border rounded-lg p-4 flex items-center justify-between transition-all ${
                task.selected ? 'border-orange-300 bg-orange-50' : 'border-gray-200'
              } ${task.completed ? 'opacity-50' : ''}`}
            >
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => toggleTaskSelection(task.id)}
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    task.selected 
                      ? 'border-orange-500 bg-orange-500' 
                      : 'border-gray-300 hover:border-orange-400'
                  }`}
                >
                  {task.selected && <Check size={12} className="text-white" />}
                </button>
                <div>
                  <p className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                    {task.title}
                  </p>
                  <button 
                    onClick={() => openReminderPopup(task)}
                    className="text-sm text-gray-500 hover:text-orange-600 flex items-center space-x-1 mt-1"
                  >
                    <Calendar size={14} />
                    <span>Due {task.due}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Add Item */}
        <div className="mb-6">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={newItemTitle}
              onChange={(e) => setNewItemTitle(e.target.value)}
              placeholder="Add new item..."
              className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && addNewItem()}
            />
            <button
              onClick={addNewItem}
              className="bg-orange-100 text-orange-600 p-2 rounded-lg hover:bg-orange-200 transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
        
        {/* Schedule Button */}
        <button
          onClick={scheduleTasks}
          disabled={selectedCount === 0}
          className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${
            selectedCount === 0 
              ? 'bg-gray-300 cursor-not-allowed' 
              : 'bg-green-500 hover:bg-green-600'
          }`}
        >
          Magically schedule these tasks
        </button>
      </div>
      
      {/* Reminder Popup */}
      {showReminderPopup && selectedTaskForReminder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm">
            <h3 className="font-bold text-lg mb-4">Set Reminder</h3>
            <p className="text-gray-600 mb-4">When would you like to be reminded for "{selectedTaskForReminder.title}"?</p>
            
            <div className="space-y-2 mb-4">
              <button
                onClick={() => selectReminderOption('2 weeks prior')}
                className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                2 weeks prior
              </button>
              <button
                onClick={() => selectReminderOption('1 week prior')}
                className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                1 week prior
              </button>
              <button
                onClick={() => selectReminderOption('3 days prior')}
                className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                3 days prior
              </button>
              <button
                onClick={() => selectReminderOption('Custom')}
                className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Custom (19 Aug 2025)
              </button>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={closeReminderPopup}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={openCalendar}
                className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Calendar Popup */}
      {showCalendar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm">
            <h3 className="font-bold text-lg mb-4">Select Date</h3>
            
            {/* Simple Calendar Representation */}
            <div className="mb-6">
              <div className="text-center mb-4">
                <p className="font-semibold">August 2025</p>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-sm">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                  <div key={index} className="font-medium text-gray-500 py-1">{day}</div>
                ))}
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                  <button
                    key={day}
                    onClick={closeCalendar}
                    className={`py-2 rounded-full ${
                      day === 5 
                        ? 'bg-orange-500 text-white' 
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={closeCalendar}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                CANCEL
              </button>
              <button
                onClick={closeCalendar}
                className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-sm text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check size={32} className="text-green-500" />
            </div>
            <h3 className="font-bold text-lg mb-2">Success!</h3>
            <p className="text-gray-600 mb-4">Your tasks are now on your calendar too</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealPlanningTemplate;