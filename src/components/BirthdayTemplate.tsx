'use client';

import React from 'react';
import BaseTemplate from './BaseTemplate';

interface BirthdayTemplateProps {
  setView: (view: string) => void;
}

const BirthdayTemplate = ({ setView }: BirthdayTemplateProps) => {
  const eventDate = new Date('2025-08-10'); // Example date for birthday
  const initialTasks = [
    { id: '1', title: 'Create guest list', due: 'Day of event', completed: false, selected: false },
    { id: '2', title: 'Book venue or party space', due: 'Day of event', completed: false, selected: false },
    { id: '3', title: 'Order birthday cake', due: 'Day of event', completed: false, selected: false },
    { id: '4', title: 'Send invitations', due: 'Day of event', completed: false, selected: false },
    { id: '5', title: 'Buy decorations and party supplies', due: 'Day of event', completed: false, selected: false },
    { id: '6', title: 'Plan party games and activities', due: 'Day of event', completed: false, selected: false },
    { id: '7', title: 'Order food and drinks', due: 'Day of event', completed: false, selected: false },
    { id: '8', title: 'Prepare party favors', due: 'Day of event', completed: false, selected: false },
  ];

  return (
    <BaseTemplate
      setView={setView}
      title="Plan a Kid's Birthday"
      eventDate={eventDate}
      initialTasks={initialTasks}
      templateId="birthday"
    />
  );
};

export default BirthdayTemplate;