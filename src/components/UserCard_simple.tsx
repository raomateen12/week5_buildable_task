import React from 'react';
import type { User } from '../data/users';
import { Button } from './Button';

interface UserCardProps {
  user: User;
  isFavorite: boolean;
  onToggleFavorite: (userId: number) => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, isFavorite, onToggleFavorite }) => {
  return (
    <div className="bg-off-white/10 backdrop-blur-sm rounded-xl p-6 border border-off-white/20 hover:border-navy-accent/50 transition-all duration-300 hover:shadow-lg">
      {/* User Avatar */}
      <div className="text-center mb-4">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-20 h-20 rounded-full mx-auto mb-3 object-cover border-2 border-off-white/30"
        />
        <h3 className="text-xl font-semibold text-off-white mb-1">
          {user.name}
        </h3>
        <p className="text-navy-accent font-medium">
          {user.role}
        </p>
      </div>

      {/* User Email */}
      <div className="mb-4">
        <p className="text-off-white/80 text-sm text-center">
          {user.email}
        </p>
      </div>

      {/* Favorite Button */}
      <div className="text-center">
        <Button
          variant={isFavorite ? "primary" : "secondary"}
          onClick={() => onToggleFavorite(user.id)}
          className="text-sm px-4 py-2"
        >
          {isFavorite ? "★ Favorite" : "☆ Add to Favorites"}
        </Button>
      </div>
    </div>
  );
};
