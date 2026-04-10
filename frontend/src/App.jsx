import { useEffect, useState } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';
import { createEmployee, deleteEmployee, getEmployees, updateEmployee } from './api/employeeApi';

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [error, setError] = useState('');

  const loadEmployees = async () => {
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch {
      setError('Failed to load employees. Ensure backend is running.');
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSubmit = async (employee) => {
    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee.id, employee);
        setEditingEmployee(null);
      } else {
        await createEmployee(employee);
      }
      setError('');
      await loadEmployees();
    } catch {
      setError('Failed to save employee.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      setError('');
      await loadEmployees();
    } catch {
      setError('Failed to delete employee.');
    }
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <h1>Employee Management System</h1>
        <p>Simple CRUD app for DevOps practice with Spring Boot, React, MySQL, and Docker.</p>
      </header>
      {error && <p className="error-message">{error}</p>}
      <main className="main-grid">
        <EmployeeForm
          onSubmit={handleSubmit}
          editingEmployee={editingEmployee}
          onCancel={() => setEditingEmployee(null)}
        />
        <EmployeeTable employees={employees} onEdit={setEditingEmployee} onDelete={handleDelete} />
      </main>
    </div>
  );
}
