'use client';

import React from 'react';
import BaseTemplate from './BaseTemplate';

interface VacationTemplateProps {
  setView: (view: string) => void;
}

const VacationTemplate = ({ setView }: VacationTemplateProps) => {
  const eventDate = new Date('2025-07-20'); // Example date for vacation
  const initialTasks = [
    { id: '1', title: 'Book flights and accommodation', due: 'Day of event', completed: false, selected: false },
    { id: '2', title: 'Plan itinerary and activities', due: 'Day of event', completed: false, selected: false },
    { id: '3', title: 'Apply for travel documents', due: 'Day of event', completed: false, selected: false },
    { id: '4', title: 'Buy travel insurance', due: 'Day of event', completed: false, selected: false },
    { id: '5', title: 'Pack luggage and essentials', due: 'Day of event', completed: false, selected: false },
    { id: '6', title: 'Arrange pet care', due: 'Day of event', completed: false, selected: false },
    { id: '7', title: 'Notify bank about travel', due: 'Day of event', completed: false, selected: false },
    { id: '8', title: 'Download offline maps', due: 'Day of event', completed: false, selected: false },
  ];

  return (
    <BaseTemplate
      setView={setView}
      title="Upcoming Family Vacation"
      eventDate={eventDate}
      initialTasks={initialTasks}
      templateId="vacation"
    />
  );
};

export default VacationTemplate;