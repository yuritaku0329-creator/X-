
import { type User, type Tweet } from '../types';

// ===================================================================================
// IMPORTANT NOTE FOR DEVELOPERS:
// This is a MOCK API service. In a real-world scenario, you CANNOT and SHOULD NOT
// handle OAuth 2.0 flows or make API calls with secrets directly from the frontend.
// The X API's token exchange endpoint has CORS restrictions and requires a client secret.
//
// A backend server (e.g., Node.js with Express) is required to:
// 1. Securely store your CLIENT_ID and CLIENT_SECRET.
// 2. Handle the OAuth 2.0 redirect and token exchange with X's servers.
// 3. Store the user's access token in a secure session (like express-session).
// 4. Proxy all API requests from the frontend to the X API, attaching the user's
//    access token to each request.
//
// These mock functions simulate the behavior of such a backend.
// ===================================================================================

const MOCK_USER: User = {
  id: '123456789',
  name: 'John Doe',
  username: 'johndoe',
  profile_image_url: 'https://picsum.photos/id/237/200/200',
};

const generateMockTweets = (count: number): Tweet[] => {
  return Array.from({ length: count }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i * 3);
    return {
      id: `tweet_${Date.now()}_${i}`,
      text: `This is an old post number ${i + 1} from my past that I might regret. #cringe #tbt #oldpost. Here is some more text to make it longer. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
      created_at: date.toISOString(),
    };
  });
};

let MOCK_TWEETS: Tweet[] = generateMockTweets(50);
let MOCK_LOGGED_IN_USER: User | null = null;


export const mockLogin = (): Promise<User> => {
  console.log('Simulating login...');
  return new Promise(resolve => {
    setTimeout(() => {
      MOCK_LOGGED_IN_USER = MOCK_USER;
      sessionStorage.setItem('x-mock-user', JSON.stringify(MOCK_USER));
      console.log('User logged in:', MOCK_USER);
      resolve(MOCK_USER);
    }, 1000);
  });
};

export const mockLogout = (): Promise<void> => {
  console.log('Simulating logout...');
  return new Promise(resolve => {
    setTimeout(() => {
      MOCK_LOGGED_IN_USER = null;
      sessionStorage.removeItem('x-mock-user');
      console.log('User logged out.');
      resolve();
    }, 500);
  });
}

export const mockCheckLogin = (): Promise<User> => {
    console.log('Checking auth status...');
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const userJson = sessionStorage.getItem('x-mock-user');
            if (userJson) {
                const user = JSON.parse(userJson);
                MOCK_LOGGED_IN_USER = user;
                console.log('Found logged in user:', user);
                resolve(user);
            } else {
                console.log('No user session found.');
                reject(new Error('Not authenticated'));
            }
        }, 500);
    });
};

export const getTweets = (userId: string): Promise<Tweet[]> => {
  console.log(`Fetching tweets for user ID: ${userId}`);
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('Returning mock tweets.');
      resolve([...MOCK_TWEETS]);
    }, 1500);
  });
};

export const deleteTweets = (tweetIds: string[]): Promise<{ deletedCount: number }> => {
  console.log(`Deleting ${tweetIds.length} tweets...`);
  return new Promise(resolve => {
    setTimeout(() => {
      const initialCount = MOCK_TWEETS.length;
      MOCK_TWEETS = MOCK_TWEETS.filter(tweet => !tweetIds.includes(tweet.id));
      const deletedCount = initialCount - MOCK_TWEETS.length;
      console.log(`Successfully deleted ${deletedCount} tweets.`);
      resolve({ deletedCount });
    }, 2000);
  });
};
