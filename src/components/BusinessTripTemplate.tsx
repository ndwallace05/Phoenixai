'use client';

import React from 'react';
import BaseTemplate from './BaseTemplate';

interface BusinessTripTemplateProps {
  setView: (view: string) => void;
}

const BusinessTripTemplate = ({ setView }: BusinessTripTemplateProps) => {
  const eventDate = new Date('2025-09-15'); // Example date for business trip
  const initialTasks = [
    { id: '1', title: 'Book flight tickets', due: 'Day of event', completed: false, selected: false },
    { id: '2', title: 'Reserve hotel accommodation', due: 'Day of event', completed: false, selected: false },
    { id: '3', title: 'Prepare presentation materials', due: 'Day of event', completed: false, selected: false },
    { id: '4', title: 'Schedule client meetings', due: 'Day of event', completed: false, selected: false },
    { id: '5', title: 'Pack business attire', due: 'Day of event', completed: false, selected: false },
    { id: '6', title: 'Arrange airport transportation', due: 'Day of event', completed: false, selected: false },
    { id: '7', title: 'Prepare expense report template', due: 'Day of event', completed: false, selected: false },
    { id: '8', title: 'Check travel insurance', due: 'Day of event', completed: false, selected: false },
  ];

  return (
    <BaseTemplate
      setView={setView}
      title="Upcoming Business Trip"
      eventDate={eventDate}
      initialTasks={initialTasks}
      templateId="business-trip"
    />
  );
};

export default BusinessTripTemplate;