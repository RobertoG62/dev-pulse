import axios from 'axios';
import { Quote } from '../types';

const FALLBACK_QUOTES: Quote[] = [
  { content: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { content: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { content: "Experience is the name everyone gives to their mistakes.", author: "Oscar Wilde" },
  { content: "The only way to learn a new programming language is by writing programs in it.", author: "Dennis Ritchie" },
  { content: "Sometimes it pays to stay in bed on Monday, rather than spending the rest of the week debugging Monday's code.", author: "Dan Salomon" },
  { content: "Perfection is achieved not when there is nothing more to add, but rather when there is nothing more to take away.", author: "Antoine de Saint-Exupery" },
  { content: "Programming isn't about what you know; it's about what you can figure out.", author: "Chris Pine" },
  { content: "The best error message is the one that never shows up.", author: "Thomas Fuchs" }
];

export async function fetchQuote(): Promise<Quote> {
  try {
    const response = await axios.get('https://api.quotable.io/random', {
      timeout: 5000
    });
    return {
      content: response.data.content,
      author: response.data.author
    };
  } catch (error) {
    // Return a random fallback quote if API fails
    const randomIndex = Math.floor(Math.random() * FALLBACK_QUOTES.length);
    return FALLBACK_QUOTES[randomIndex];
  }
}
