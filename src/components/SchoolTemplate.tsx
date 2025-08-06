'use client';

import React from 'react';
import BaseTemplate from './BaseTemplate';

interface SchoolTemplateProps {
  setView: (view: string) => void;
}

const SchoolTemplate = ({ setView }: SchoolTemplateProps) => {
  const eventDate = new Date('2025-08-25'); // Example date for back to school
  const initialTasks = [
    { id: '1', title: 'Buy school supplies', due: 'Day of event', completed: false, selected: false },
    { id: '2', title: 'Get new school uniforms/clothes', due: 'Day of event', completed: false, selected: false },
    { id: '3', title: 'Schedule school physical/medical checkup', due: 'Day of event', completed: false, selected: false },
    { id: '4', title: 'Complete summer reading assignments', due: 'Day of event', completed: false, selected: false },
    { id: '5', title: 'Organize study area at home', due: 'Day of event', completed: false, selected: false },
    { id: '6', title: 'Set up morning routine', due: 'Day of event', completed: false, selected: false },
    { id: '7', title: 'Meet teachers and tour school', due: 'Day of event', completed: false, selected: false },
    { id: '8', title: 'Plan after-school activities', due: 'Day of event', completed: false, selected: false },
  ];

  return (
    <BaseTemplate
      setView={setView}
      title="Back to School"
      eventDate={eventDate}
      initialTasks={initialTasks}
      templateId="school"
    />
  );
};

export default SchoolTemplate;