'use client';

import React from 'react';
import BaseTemplate from './BaseTemplate';

interface PartyTemplateProps {
  setView: (view: string) => void;
}

const PartyTemplate = ({ setView }: PartyTemplateProps) => {
  const eventDate = new Date('2025-09-05'); // Example date for party
  const initialTasks = [
    { id: '1', title: 'Set party theme and date', due: 'Day of event', completed: false, selected: false },
    { id: '2', title: 'Create guest list', due: 'Day of event', completed: false, selected: false },
    { id: '3', title: 'Book venue or prepare home', due: 'Day of event', completed: false, selected: false },
    { id: '4', title: 'Send invitations', due: 'Day of event', completed: false, selected: false },
    { id: '5', title: 'Plan menu and drinks', due: 'Day of event', completed: false, selected: false },
    { id: '6', title: 'Buy decorations', due: 'Day of event', completed: false, selected: false },
    { id: '7', title: 'Create playlist', due: 'Day of event', completed: false, selected: false },
    { id: '8', title: 'Plan party activities', due: 'Day of event', completed: false, selected: false },
  ];

  return (
    <BaseTemplate
      setView={setView}
      title="Plan a Party"
      eventDate={eventDate}
      initialTasks={initialTasks}
      templateId="party"
    />
  );
};

export default PartyTemplate;