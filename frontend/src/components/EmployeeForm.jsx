import { useEffect, useState } from 'react';

const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
  salary: ''
};

export default function EmployeeForm({ onSubmit, editingEmployee, onCancel }) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingEmployee) {
      setFormData({
        firstName: editingEmployee.firstName || '',
        lastName: editingEmployee.lastName || '',
        email: editingEmployee.email || '',
        department: editingEmployee.department || '',
        salary: editingEmployee.salary || ''
      });
    } else {
      setFormData(initialState);
    }
  }, [editingEmployee]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ ...formData, salary: Number(formData.salary) });
    setFormData(initialState);
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <h2>{editingEmployee ? 'Update Employee' : 'Add Employee'}</h2>
      <input name="firstName" placeholder="First name" value={formData.firstName} onChange={handleChange} required />
      <input name="lastName" placeholder="Last name" value={formData.lastName} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
      <input name="department" placeholder="Department" value={formData.department} onChange={handleChange} required />
      <input name="salary" type="number" placeholder="Salary" value={formData.salary} onChange={handleChange} required />
      <div className="button-row">
        <button type="submit">{editingEmployee ? 'Update' : 'Create'}</button>
        {editingEmployee && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
