
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { type User, type Tweet } from '../types';
import { getTweets, deleteTweets } from '../services/xApi';
import LoadingSpinner from './LoadingSpinner';
import ConfirmationModal from './ConfirmationModal';
import TweetCard from './TweetCard';
import Toast from './Toast';

interface DashboardPageProps {
  user: User;
  onLogout: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ user, onLogout }) => {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [selectedTweets, setSelectedTweets] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchTweets = useCallback(async () => {
    setIsLoading(true);
    const userTweets = await getTweets(user.id);
    setTweets(userTweets);
    setIsLoading(false);
  }, [user.id]);

  useEffect(() => {
    fetchTweets();
  }, [fetchTweets]);

  const handleSelectTweet = (tweetId: string) => {
    setSelectedTweets(prev => {
      const newSet = new Set(prev);
      if (newSet.has(tweetId)) {
        newSet.delete(tweetId);
      } else {
        newSet.add(tweetId);
      }
      return newSet;
    });
  };
  
  const selectedCount = selectedTweets.size;
  
  const handleSelectAll = () => {
    if(selectedCount === tweets.length){
      setSelectedTweets(new Set());
    } else {
      setSelectedTweets(new Set(tweets.map(t => t.id)));
    }
  }

  const handleDelete = async () => {
    if (selectedCount === 0) return;
    setIsModalOpen(false);
    setIsDeleting(true);
    
    const tweetIdsToDelete = Array.from(selectedTweets);
    const result = await deleteTweets(tweetIdsToDelete);

    setTweets(prev => prev.filter(tweet => !tweetIdsToDelete.includes(tweet.id)));
    setSelectedTweets(new Set());
    setIsDeleting(false);

    setToastMessage(`${result.deletedCount} post(s) successfully deleted.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const MemoizedTweetList = useMemo(() => {
    return tweets.map(tweet => (
      <TweetCard
        key={tweet.id}
        tweet={tweet}
        isSelected={selectedTweets.has(tweet.id)}
        onSelect={handleSelectTweet}
      />
    ));
  }, [tweets, selectedTweets]);

  return (
    <div className="min-h-screen bg-x-darker">
      <header className="sticky top-0 bg-x-darker/80 backdrop-blur-sm z-10 border-b border-gray-700">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src={user.profile_image_url} alt={user.name} className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-bold">{user.name}</p>
              <p className="text-sm text-x-light-gray">@{user.username}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="border border-x-dark-gray text-x-light-gray font-bold py-2 px-4 rounded-full hover:bg-gray-800 hover:border-red-500 hover:text-red-400 transition-colors"
          >
            Logout
          </button>
        </div>
        <div className="container mx-auto px-4 py-3 flex justify-between items-center border-t border-gray-800">
            <div>
                 <input 
                    type="checkbox"
                    checked={selectedCount > 0 && selectedCount === tweets.length}
                    onChange={handleSelectAll}
                    disabled={tweets.length === 0}
                    className="w-5 h-5 rounded bg-x-dark border-x-dark-gray text-x-blue focus:ring-x-blue"
                 />
                 <label className="ml-3 text-x-light-gray">
                   {selectedCount === tweets.length ? 'Deselect All' : 'Select All'} ({selectedCount} / {tweets.length})
                 </label>
            </div>
            <button
            onClick={() => setIsModalOpen(true)}
            disabled={selectedCount === 0 || isDeleting}
            className="bg-red-600 text-white font-bold py-2 px-5 rounded-full flex items-center justify-center transition-opacity hover:bg-red-700 disabled:bg-red-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
            {isDeleting ? 'Deleting...' : `Delete Selected (${selectedCount})`}
            </button>
        </div>
      </header>

      <main className="container mx-auto p-4">
        {isLoading ? (
          <div className="text-center py-20">
            <LoadingSpinner />
            <p className="mt-4 text-x-light-gray">Fetching your post history...</p>
          </div>
        ) : tweets.length > 0 ? (
          <div className="space-y-4">
            {MemoizedTweetList}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-gray-700 rounded-lg">
            <h2 className="text-2xl font-bold">No Posts Found</h2>
            <p className="text-x-light-gray mt-2">Your post history appears to be clean!</p>
          </div>
        )}
      </main>

      {isModalOpen && (
        <ConfirmationModal
          onConfirm={handleDelete}
          onCancel={() => setIsModalOpen(false)}
          count={selectedCount}
        />
      )}

      {toastMessage && <Toast message={toastMessage} />}

    </div>
  );
};

export default DashboardPage;
