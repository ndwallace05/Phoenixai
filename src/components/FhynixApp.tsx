'use client';

import React, { useState, useEffect } from 'react';
import { Home, Bot, Calendar, Star, BarChart2, Book, Pencil, Syringe, Dumbbell, Mail, Plus, Send, Image as ImageIcon, Mic, ChevronLeft, User, Users, Briefcase, Smile } from 'lucide-react';
import MealPlanningTemplate from './MealPlanningTemplate';
import BusinessTripTemplate from './BusinessTripTemplate';
import VacationTemplate from './VacationTemplate';
import BirthdayTemplate from './BirthdayTemplate';
import PartyTemplate from './PartyTemplate';
import SchoolTemplate from './SchoolTemplate';

// Helper component for SVG icons that aren't in lucide-react
const CustomIcon = ({ path, className = "w-6 h-6" }: { path: string; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path}></path>
  </svg>
);

// --- Chart Components ---
interface DonutChartProps {
  data: { value: number; color: string }[];
  centerText: string;
  size?: number;
}

const DonutChart = ({ data, centerText, size = 180 }: DonutChartProps) => {
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />
        {data.map((item, index) => {
          const dasharray = (item.value / 100) * circumference;
          const currentOffset = offset;
          offset += dasharray;
          return (
            <circle
              key={index}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={item.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${dasharray} ${circumference - dasharray}`}
              strokeDashoffset={-currentOffset}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-xl font-bold text-gray-700">{centerText}</span>
      </div>
    </div>
  );
};

// --- Screen Components ---
interface HomeScreenProps {
  setView: (view: string) => void;
}

const HomeScreen = ({ setView }: HomeScreenProps) => {
  const [activeSlide, setActiveSlide] = useState(0);
  
  const myTimeData = [
    { value: 26.8, color: '#3B82F6' },
    { value: 29.2, color: '#6B7280' },
    { value: 44.0, color: '#E5E7EB' },
  ];
  
  const otherUsersData = [
    { value: 29.8, color: '#3B82F6' },
    { value: 4.8, color: '#F97316' },
    { value: 4.8, color: '#EF4444' },
    { value: 4.8, color: '#10B981' },
    { value: 8.3, color: '#F59E0B' },
    { value: 10.7, color: '#8B5CF6' },
    { value: 7.1, color: '#EC4899' },
    { value: 29.8, color: '#E5E7EB' },
  ];
  
  const slides = [
    {
      title: 'My Time',
      chartData: myTimeData,
      legend: [
        { label: 'WORK (26.8%)', value: '45h', color: '#3B82F6' },
        { label: 'OTHER (44.0%)', value: '74h', color: '#6B7280' },
        { label: 'SLEEP (29.2%)', value: '49h', color: '#E5E7EB', isInactive: true },
      ],
      insight: 'You spent 15% more time on work.',
      tip: '10+ tips to relax'
    },
    {
      title: 'Other Fhynix Users',
      chartData: otherUsersData,
      legend: [
        { label: 'WORK (29.8%)', value: '50h', color: '#3B82F6' },
        { label: 'SELF (8.3%)', value: '14h', color: '#F59E0B' },
        { label: 'FAMILY (4.8%)', value: '8h', color: '#F97316' },
        { label: 'KID (10.7%)', value: '18h', color: '#8B5CF6' },
        { label: 'OTHER (4.8%)', value: '8h', color: '#EF4444' },
        { label: 'PARTNER (7.1%)', value: '12h', color: '#EC4899' },
        { label: 'HOME (4.8%)', value: '8h', color: '#10B981' },
        { label: 'SLEEP (29.8%)', value: '50h', color: '#E5E7EB', isInactive: true },
      ],
      insight: 'Fhynix users spent 10% more time on themselves.',
      tip: '10+ ideas for Well-being'
    }
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);
  
  const currentSlide = slides[activeSlide];
  
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Getting Started */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">Getting Started</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center text-center">
                <img src="https://placehold.co/100x100/25D366/FFFFFF?text=WA" alt="WhatsApp" className="w-16 h-16 mb-2 rounded-full" />
                <p className="font-semibold text-gray-700">Connect us via WhatsApp</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center text-center">
                <img src="https://placehold.co/100x100/3B82F6/FFFFFF?text=AI" alt="Gen AI" className="w-16 h-16 mb-2 rounded-full" />
                <p className="font-semibold text-gray-700">Explore the power of GenAI!</p>
              </div>
            </div>
          </div>
          
          {/* Time Insights Carousel */}
          <div className="bg-white p-4 rounded-xl shadow-sm overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">{currentSlide.title}</h3>
              <p className="text-sm text-gray-500 text-right">FOR LAST WEEK<br/>27 Jul to 02 Aug</p>
            </div>
            <div className="flex justify-center mb-4">
              <DonutChart data={currentSlide.chartData} centerText="Last Week" />
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-4">
              {currentSlide.legend.map((item, index) => (
                <div key={index} className={`flex items-center space-x-2 ${item.isInactive ? 'opacity-50' : ''}`}>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="font-semibold">{item.value}</span>
                  <span className="text-gray-600">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="text-center bg-orange-50 p-3 rounded-lg">
              <p className="font-semibold text-gray-800">{currentSlide.insight}</p>
              <a href="#" className="text-orange-500 font-semibold">{currentSlide.tip}</a>
            </div>
            <div className="flex justify-center mt-4 space-x-2">
              {slides.map((_, index) => (
                <div key={index} className={`w-2 h-2 rounded-full ${activeSlide === index ? 'bg-orange-500' : 'bg-gray-300'}`} />
              ))}
            </div>
          </div>
        </div>
        
        {/* Right Column */}
        <div className="space-y-6">
          {/* My Notes */}
          <div className="bg-white p-4 rounded-xl shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-gray-800">My Notes</h3>
            <p className="text-sm text-gray-500">Keep track of to-dos, notes and crazy dreams!</p>
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 border-2 border-gray-300 rounded-full"></div>
                <span>Testing the notes</span>
              </div>
              <span className="text-gray-400 cursor-pointer">×</span>
            </div>
            <button className="w-full bg-orange-100 text-orange-600 font-semibold py-2 px-4 rounded-lg flex items-center justify-center space-x-2">
              <Plus size={18} />
              <span>Add Note</span>
            </button>
          </div>
          
          {/* Fhynix Planner */}
          <div className="bg-white p-4 rounded-xl shadow-sm space-y-3">
            <h2 className="text-xl font-bold text-gray-800 flex items-center">
              <CustomIcon path="M3 3h18v18H3V3zm4 4v4h4V7H7zm6 0v4h4V7h-4zm-6 6v4h4v-4H7zm6 0v4h4v-4h-4z" className="w-6 h-6 mr-2 text-orange-500"/> 
              Start with Fhynix Planner
            </h2>
            <p className="text-gray-600">Use pre-built templates to save time</p>
            <button onClick={() => setView('Templates')} className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl shadow-md hover:bg-orange-600 transition-colors">
              Explore Templates
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AIScreen = () => {
  return (
    <div className="h-full flex flex-col p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
      <h1 className="text-center text-2xl font-bold text-gray-800 mb-8">FHYNIX AI (BETA)</h1>
      <div className="flex-grow space-y-4 bg-white p-6 rounded-xl shadow-sm">
        <div className="bg-gray-100 p-3 rounded-xl self-start max-w-md shadow-sm">
          <p className="text-gray-700">I am your productivity bot. I can help create events, tasks and reminders for you</p>
        </div>
        <div className="bg-gray-100 p-3 rounded-xl self-start max-w-md shadow-sm">
          <p className="text-gray-700">Or you can choose one of the recommended events below and edit as per your routine</p>
        </div>
        <div className="flex flex-wrap gap-2 pt-4">
          {['Workout 8am - 9am', 'Dinner 8pm - 9pm', 'Plan for tomorrow 9pm - 9:30pm', 'Reading 10pm - 10:15pm', 'Meeting 11am - 12pm', 'Daily ToDos 9am - 9:30am'].map(item => (
            <button key={item} className="bg-white text-gray-700 border border-gray-300 px-3 py-1.5 rounded-lg text-sm shadow-sm hover:bg-gray-50 transition-colors">{item}</button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center space-x-2 bg-white p-2 rounded-full shadow-md border border-gray-200">
        <input type="text" placeholder="Pay bills tomm at 4 pm" className="flex-grow bg-transparent focus:outline-none px-4 text-gray-700"/>
        <button className="text-gray-500 p-2 rounded-full hover:bg-gray-100"><ImageIcon size={24}/></button>
        <button className="text-gray-500 p-2 rounded-full hover:bg-gray-100"><Mic size={24}/></button>
        <button className="bg-gray-800 text-white p-3 rounded-full hover:bg-gray-900 transition-colors"><Send size={20}/></button>
      </div>
    </div>
  );
};

const DiscoverScreen = () => {
  const habits = [
    { icon: <Book className="text-blue-500"/>, name: 'Reading', details: '30min weekdays • 9:00 PM' },
    { icon: <Pencil className="text-yellow-500"/>, name: 'Check kids school work', details: '30min weekly • 1:00 PM' },
    { icon: <Syringe className="text-pink-500"/>, name: 'Skin care routine', details: '30min weekdays • 10:00 PM' },
    { icon: <Dumbbell className="text-purple-500"/>, name: 'Gym', details: '1hour weekdays • 8:00 AM' },
    { icon: <Mail className="text-green-500"/>, name: 'Check Emails and To-dos', details: '15min weekdays • 9:15 AM' },
  ];
  
  const categories = ['Trending', 'Fitness', 'Morning Routine', 'Evening Routine', 'Productivity', 'Finances', 'Relax', 'Home'];
  const [activeCategory, setActiveCategory] = useState('Trending');
  
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Let's build healthy Habits</h1>
      <p className="text-gray-600 max-w-2xl">Check personalized routines for you to stay organized, happy and healthy. Select and add to fhynix!</p>
      
      <div className="border-b border-gray-200">
        <div className="overflow-x-auto whitespace-nowrap -mb-px">
          {categories.map(cat => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)} 
              className={`inline-block px-4 py-3 text-sm font-semibold border-b-2 ${activeCategory === cat ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {habits.map(habit => (
          <div key={habit.name} className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4">
              <div className="bg-gray-100 p-3 rounded-lg">{habit.icon}</div>
              <div>
                <p className="font-bold text-gray-800">{habit.name}</p>
                <p className="text-sm text-gray-500">{habit.details}</p>
              </div>
            </div>
            <button className="bg-orange-100 text-orange-500 p-2 rounded-full hover:bg-orange-200 transition-colors">
              <Plus size={24}/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const InsightsScreen = () => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="text-center">
        <img src="https://placehold.co/80x80/F97316/FFFFFF?text=F" alt="Fhynix Logo" className="w-20 h-20 rounded-full mx-auto" />
        <h1 className="text-3xl font-bold text-orange-500 mt-4">Personalized Weekly Lifestyle Summary</h1>
        <p className="text-gray-500">Updates every friday</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">nathan's Jul 28 - Aug 3 with Fhynix</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <User size={40} className="mx-auto text-gray-500 mb-2"/>
                <p className="font-bold text-lg">Personal</p>
                <p className="text-sm text-gray-500">1 Events / 1 Hours</p>
              </div>
              <div className="text-center">
                <Smile size={40} className="mx-auto text-yellow-500 mb-2"/>
                <p className="font-bold text-lg">Kids</p>
                <p className="text-sm text-gray-500">0 Events / 0 Hours</p>
              </div>
              <div className="text-center">
                <Users size={40} className="mx-auto text-blue-500 mb-2"/>
                <p className="font-bold text-lg">Family</p>
                <p className="text-sm text-gray-500">0 Events / 0 Hours</p>
              </div>
              <div className="text-center">
                <Briefcase size={40} className="mx-auto text-green-500 mb-2"/>
                <p className="font-bold text-lg">Others</p>
                <p className="text-sm text-gray-500">9 Events / 74 Hours</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-xl shadow-sm text-left">
            <h2 className="text-lg font-bold text-gray-800 mb-2">Last week's highlights</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              <li>Check the email from Sheila</li>
              <li>Money meeting with Rachel</li>
              <li>Gym</li>
              <li>Daily record</li>
            </ul>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-gray-600">Events created till today</p>
            <div className="mx-auto w-24 h-24 mt-2 bg-white border-8 border-orange-200 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-4xl font-bold text-orange-500">5</span>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-xl shadow-sm text-left">
            <h2 className="text-lg font-bold text-gray-800 mb-2">Popular with Fhynix users</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center"><Book size={16} className="mr-2 text-blue-500"/> Reading</li>
              <li className="flex items-center"><CustomIcon path="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" className="w-4 h-4 mr-2 text-purple-500"/> Meditation</li>
              <li className="flex items-center"><CustomIcon path="M12 2c-5.52 0-10 4.48-10 10 0 3.17 1.48 5.99 3.75 7.81L12 22l6.25-2.19C20.52 17.99 22 15.17 22 12c0-5.52-4.48-10-10-10zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" className="w-4 h-4 mr-2 text-cyan-500"/> 2L water check</li>
              <li className="flex items-center"><CustomIcon path="M17.63 5.84C17.27 5.33 16.67 5 16 5L8 5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h8c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16z" className="w-4 h-4 mr-2 text-red-500"/> No Phone after 10pm</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

interface TemplatesScreenProps {
  setView: (view: string) => void;
}

const TemplatesScreen = ({ setView }: TemplatesScreenProps) => {
  const activeTemplates = [
    { name: 'Meal and Home Planning', date: '19 Aug', img: 'https://placehold.co/300x200/A7F3D0/14532D?text=Meal+Planning', id: 'meal-planning' }
  ];
  
  const newTemplates = [
    { name: 'Upcoming Business trip', img: 'https://placehold.co/300x200/BAE6FD/0C4A6E?text=Business+Trip', id: 'business-trip' },
    { name: 'Upcoming family Vacation', img: 'https://placehold.co/300x200/FBCFE8/831843?text=Vacation', id: 'vacation' },
    { name: 'Plan a Kid\'s birthday', img: 'https://placehold.co/300x200/FECACA/7F1D1D?text=Birthday', id: 'birthday' },
    { name: 'Plan a party', img: 'https://placehold.co/300x200/FDE68A/854D0E?text=Party', id: 'party' },
    { name: 'Back to School', img: 'https://placehold.co/300x200/DDD6FE/4C1D95?text=School', id: 'school' },
    { name: 'Meal and Home Planning', img: 'https://placehold.co/300x200/A7F3D0/14532D?text=Meal+Planning', id: 'meal-planning-2' },
  ];
  
  const openTemplate = (templateId: string) => {
    switch (templateId) {
      case 'meal-planning':
      case 'meal-planning-2':
        setView('MealPlanning');
        break;
      case 'business-trip':
        setView('BusinessTrip');
        break;
      case 'vacation':
        setView('Vacation');
        break;
      case 'birthday':
        setView('Birthday');
        break;
      case 'party':
        setView('Party');
        break;
      case 'school':
        setView('School');
        break;
      default:
        // Default fallback
        break;
    }
  };
  
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <header className="flex items-center mb-6">
        <button onClick={() => setView('Home')} className="p-2 rounded-full hover:bg-gray-100">
          <ChevronLeft size={24} className="text-gray-700"/>
        </button>
        <h1 className="flex-grow text-center font-bold text-2xl text-gray-800">Templates</h1>
        <div className="w-8"></div>
      </header>
      
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Do more with templates</h2>
          <p className="text-gray-600">Use pre-built templates to save time Try Now.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-orange-600 mb-3">ACTIVE TEMPLATES</h3>
            <div className="relative group cursor-pointer" onClick={() => openTemplate(activeTemplates[0].id)}>
              <img src={activeTemplates[0].img} alt={activeTemplates[0].name} className="w-full h-auto rounded-xl object-cover shadow-lg group-hover:shadow-xl transition-shadow"/>
              <div className="absolute bottom-0 left-0 bg-black bg-opacity-50 text-white p-4 rounded-bl-xl rounded-tr-xl">
                <p className="font-bold">{activeTemplates[0].name}</p>
                <p className="text-xs flex items-center"><span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>{activeTemplates[0].date}</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-500 mb-3">START NEW</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {newTemplates.map(template => (
                <div key={template.id} className="relative group cursor-pointer" onClick={() => openTemplate(template.id)}>
                  <img src={template.img} alt={template.name} className="w-full h-32 rounded-xl object-cover shadow-md group-hover:shadow-lg transition-shadow"/>
                  <div className="absolute inset-0 bg-black bg-opacity-20 rounded-xl flex items-end p-2">
                    <p className="text-white font-bold text-sm">{template.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---
const FhynixApp = () => {
  const [view, setView] = useState('Home');
  
  const renderView = () => {
    switch (view) {
      case 'Home':
        return <HomeScreen setView={setView} />;
      case 'Routine':
        return <div className="p-8 text-center text-gray-500">Routine Screen - Coming Soon!</div>;
      case 'AI':
        return <AIScreen />;
      case 'Discover':
        return <DiscoverScreen />;
      case 'Insights':
        return <InsightsScreen />;
      case 'Templates':
        return <TemplatesScreen setView={setView} />;
      case 'MealPlanning':
        return <MealPlanningTemplate setView={setView} />;
      case 'BusinessTrip':
        return <BusinessTripTemplate setView={setView} />;
      case 'Vacation':
        return <VacationTemplate setView={setView} />;
      case 'Birthday':
        return <BirthdayTemplate setView={setView} />;
      case 'Party':
        return <PartyTemplate setView={setView} />;
      case 'School':
        return <SchoolTemplate setView={setView} />;
      default:
        return <HomeScreen setView={setView} />;
    }
  };
  
  const NavItem = ({ label, icon, active, onClick }: { label: string; icon: React.ReactNode; active: boolean; onClick: () => void }) => (
    <button onClick={onClick} className={`flex items-center w-full text-left px-4 py-3 rounded-lg transition-colors ${active ? 'bg-orange-100 text-orange-600' : 'text-gray-600 hover:bg-gray-100'}`}>
      <div className="mr-3">{icon}</div>
      <span className="font-semibold">{label}</span>
    </button>
  );
  
  return (
    <div className="w-full min-h-screen bg-[#FFFBF5] font-sans text-gray-800 flex">
      {/* Sidebar Navigation */}
      {view !== 'Templates' && (
        <aside className="w-64 bg-white/80 backdrop-blur-sm border-r border-gray-200 p-4 flex-col hidden md:flex">
          <div className="flex items-center mb-8">
            <img src="https://placehold.co/40x40/F97316/FFFFFF?text=F" alt="Fhynix Logo" className="w-10 h-10 rounded-lg" />
            <h1 className="text-2xl font-bold text-gray-800 ml-3">Fhynix</h1>
          </div>
          <nav className="space-y-2">
            <NavItem label="Home" icon={<Home size={24}/>} active={view === 'Home'} onClick={() => setView('Home')} />
            <NavItem label="Routine" icon={<Calendar size={24}/>} active={view === 'Routine'} onClick={() => setView('Routine')} />
            <NavItem label="AI" icon={<Bot size={24}/>} active={view === 'AI'} onClick={() => setView('AI')} />
            <NavItem label="Discover" icon={<Star size={24}/>} active={view === 'Discover'} onClick={() => setView('Discover')} />
            <NavItem label="Insights" icon={<BarChart2 size={24}/>} active={view === 'Insights'} onClick={() => setView('Insights')} />
          </nav>
        </aside>
      )}
      
      {/* Main Content */}
      <main className="flex-grow overflow-y-auto pb-20 md:pb-0">
        {renderView()}
      </main>
      
      {/* Mobile Bottom Navigation */}
      {view !== 'Templates' && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-t border-gray-200">
          <div className="flex justify-around items-center h-20 px-2">
            <button onClick={() => setView('Home')} className={`flex flex-col items-center justify-center w-1/5 space-y-1 ${view === 'Home' ? 'text-orange-500' : 'text-gray-500'}`}>
              <Home size={28}/> 
              <span className="text-xs">Home</span>
            </button>
            <button onClick={() => setView('Routine')} className={`flex flex-col items-center justify-center w-1/5 space-y-1 ${view === 'Routine' ? 'text-orange-500' : 'text-gray-500'}`}>
              <Calendar size={28}/> 
              <span className="text-xs">Routine</span>
            </button>
            <button onClick={() => setView('AI')} className={`flex flex-col items-center justify-center w-1/5 space-y-1 ${view === 'AI' ? 'text-orange-500' : 'text-gray-500'}`}>
              <Bot size={28}/> 
              <span className="text-xs">AI</span>
            </button>
            <button onClick={() => setView('Discover')} className={`flex flex-col items-center justify-center w-1/5 space-y-1 ${view === 'Discover' ? 'text-orange-500' : 'text-gray-500'}`}>
              <Star size={28}/> 
              <span className="text-xs">Discover</span>
            </button>
            <button onClick={() => setView('Insights')} className={`flex flex-col items-center justify-center w-1/5 space-y-1 ${view === 'Insights' ? 'text-orange-500' : 'text-gray-500'}`}>
              <BarChart2 size={28}/> 
              <span className="text-xs">Insights</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FhynixApp;