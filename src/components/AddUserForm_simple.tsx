import React, { useState } from 'react';
import type { User } from '../data/users';
import { Button } from './Button';

interface AddUserFormProps {
  onAddUser: (user: Omit<User, 'id'>) => void;
  onCancel: () => void;
}

export const AddUserForm: React.FC<AddUserFormProps> = ({ onAddUser, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    avatar: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.role && formData.email) {
      onAddUser({
        ...formData,
        avatar: formData.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      });
      setFormData({ name: '', role: '', email: '', avatar: '' });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="fixed inset-0 bg-navy-blue/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-off-white/95 backdrop-blur-lg rounded-xl p-6 w-full max-w-md border border-off-white/30 shadow-xl">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-navy-blue mb-2">Add New Team Member</h2>
          <div className="w-12 h-1 bg-navy-accent mx-auto rounded-full"></div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-navy-blue mb-1">
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-off-white/50 text-navy-blue border border-off-white/40 rounded-lg focus:border-navy-accent focus:outline-none transition-all duration-300 placeholder-gray-500"
              placeholder="Enter full name"
            />
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium text-navy-blue mb-1">
              Role *
            </label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-off-white/50 text-navy-blue border border-off-white/40 rounded-lg focus:border-navy-accent focus:outline-none transition-all duration-300 cursor-pointer"
            >
              <option value="">Select a role</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="Full Stack Developer">Full Stack Developer</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="DevOps Engineer">DevOps Engineer</option>
              <option value="Product Manager">Product Manager</option>
              <option value="QA Engineer">QA Engineer</option>
              <option value="Data Scientist">Data Scientist</option>
            </select>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-navy-blue mb-1">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-off-white/50 text-navy-blue border border-off-white/40 rounded-lg focus:border-navy-accent focus:outline-none transition-all duration-300 placeholder-gray-500"
              placeholder="user@company.com"
            />
          </div>

          <div>
            <label htmlFor="avatar" className="block text-sm font-medium text-navy-blue mb-1">
              Avatar URL (optional)
            </label>
            <input
              type="url"
              id="avatar"
              name="avatar"
              value={formData.avatar}
              onChange={handleChange}
              placeholder="https://example.com/avatar.jpg"
              className="w-full px-3 py-2 bg-off-white/50 text-navy-blue border border-off-white/40 rounded-lg focus:border-navy-accent focus:outline-none transition-all duration-300 placeholder-gray-500"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <Button type="submit" variant="primary" className="flex-1">
              Add Member
            </Button>
            <Button type="button" variant="secondary" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
