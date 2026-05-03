import React from 'react';
import ReactDOM from 'react-dom/client';
import EmployeeList from './EmployeeList.jsx';

console.log('employees.jsx loaded');
console.log('content element:', document.getElementById('content'));

const root = ReactDOM.createRoot(document.getElementById('content'));
console.log('root created:', root);

root.render(<EmployeeList />);
console.log('render called');