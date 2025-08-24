
import React from 'react';
import { type Tweet } from '../types';

interface TweetCardProps {
  tweet: Tweet;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const TweetCard: React.FC<TweetCardProps> = ({ tweet, isSelected, onSelect }) => {
  const formattedDate = new Date(tweet.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div
      onClick={() => onSelect(tweet.id)}
      className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors duration-200 ${
        isSelected
          ? 'bg-blue-900/50 border-x-blue'
          : 'bg-x-dark border-gray-700 hover:bg-gray-800'
      }`}
    >
      <div className="flex-shrink-0 pt-1">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(tweet.id)}
          className="w-5 h-5 rounded bg-x-dark border-x-dark-gray text-x-blue focus:ring-x-blue"
        />
      </div>
      <div className="ml-4 flex-grow">
        <div className="flex justify-between items-center mb-1">
          <p className="font-bold text-gray-400 text-sm">Post</p>
          <p className="text-xs text-x-dark-gray">{formattedDate}</p>
        </div>
        <p className="text-gray-200 whitespace-pre-wrap">{tweet.text}</p>
      </div>
    </div>
  );
};

export default TweetCard;
