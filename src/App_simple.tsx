import { useState } from 'react';
import type { User } from './data/users';
import { users as initialUsers } from './data/users';
import { UserCard } from './components/UserCard';
import { SearchBar } from './components/SearchBar';
import { Dropdown } from './components/Dropdown';
import { Button } from './components/Button';
import { AddUserForm } from './components/AddUserForm';
import './App.css';

type SortOption = 'name-asc' | 'name-desc' | 'role-asc' | 'role-desc' | '';

function App() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('');
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [showAddForm, setShowAddForm] = useState(false);

  // Filter users based on search term
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort users based on sort option
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    switch (sortOption) {
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      case 'role-asc':
        return a.role.localeCompare(b.role);
      case 'role-desc':
        return b.role.localeCompare(a.role);
      default:
        return 0;
    }
  });

  const displayUsers = sortedUsers;

  const handleToggleFavorite = (userId: number) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(userId)) {
        newFavorites.delete(userId);
      } else {
        newFavorites.add(userId);
      }
      return newFavorites;
    });
  };

  const handleAddUser = (newUser: Omit<User, 'id'>) => {
    const user: User = {
      ...newUser,
      id: Math.max(...users.map(u => u.id)) + 1
    };
    setUsers(prev => [...prev, user]);
    setShowAddForm(false);
  };

  const sortOptions = [
    { value: '', label: 'Default' },
    { value: 'name-asc', label: 'Name A-Z' },
    { value: 'name-desc', label: 'Name Z-A' },
    { value: 'role-asc', label: 'Role A-Z' },
    { value: 'role-desc', label: 'Role Z-A' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-blue to-navy-light p-6">
      <div className="max-w-6xl mx-auto">
        {/* Simple Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-off-white mb-2">
            Team Directory
          </h1>
          <p className="text-off-white/80">Find and explore our team members</p>
        </div>

        {/* Simple Search */}
        <div className="mb-6 max-w-md mx-auto">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search team members..."
          />
        </div>

        {/* Simple Controls */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <Dropdown
            value={sortOption}
            onChange={(value) => setSortOption(value as SortOption)}
            options={sortOptions}
            placeholder="Sort by..."
          />
          
          <Button
            variant="primary"
            onClick={() => setShowAddForm(true)}
          >
            Add Member
          </Button>
        </div>

        {/* Team Members Cards */}
        {displayUsers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                isFavorite={favorites.has(user.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl text-off-white mb-2">No team members found</h3>
            <p className="text-off-white/70">Try adjusting your search terms</p>
          </div>
        )}

        {/* Add User Form Modal */}
        {showAddForm && (
          <AddUserForm
            onAddUser={handleAddUser}
            onCancel={() => setShowAddForm(false)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
