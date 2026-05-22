// ============================================
// String Utility Functions
// 14 string methods for search, display & cleaning
// ============================================

// 1. trim() - Clean whitespace from form inputs
export const cleanInput = (str) => typeof str === 'string' ? str.trim() : str;

// 2. toLowerCase() - Normalize for case-insensitive search
export const normalizeSearch = (str) => typeof str === 'string' ? str.toLowerCase() : str;

// 3. toUpperCase() - Format headings for display
export const formatHeading = (str) => typeof str === 'string' ? str.toUpperCase() : str;

// 4. includes() - Check if string contains search term
export const containsText = (str, search) => 
    typeof str === 'string' && typeof search === 'string' ? str.toLowerCase().includes(search.toLowerCase()) : false;

// 5. startsWith() - Filter items starting with a letter
export const startsWithLetter = (str, letter) => typeof str === 'string' ? str.toLowerCase().startsWith(letter.toLowerCase()) : false;

// 6. endsWith() - Check if string ends with specific text
export const endsWithText = (str, suffix) => typeof str === 'string' ? str.toLowerCase().endsWith(suffix.toLowerCase()) : false;

// 7. slice() - Truncate long descriptions
export const truncateText = (str, maxLength = 50) => {
    if (typeof str !== 'string') return str;
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength) + '...';
};

// 8. replace() - Format currency with commas
export const formatCurrency = (str) => str ? String(str).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '0';

// 9. split() - Parse comma-separated tags
export const parseTags = (str) => typeof str === 'string' ? str.split(',').map(tag => tag.trim()) : [];

// 10. charAt() - Get first character for avatar initial
export const getInitial = (str) => typeof str === 'string' ? str.charAt(0).toUpperCase() : '';

// 11. indexOf() - Find position of substring
export const findPosition = (str, substring) => typeof str === 'string' ? str.indexOf(substring) : -1;

// 12. concat() - Build formatted label strings
export const buildLabel = (label, value) => label.concat(': ', value);

// 13. padStart() - Format campaign IDs e.g. #001
export const formatId = (id) => String(id).padStart(3, '0');

// 14. repeat() - Generate star rating display
export const generateStars = (rating) => {
    const numRating = Number(rating) || 0;
    const full = Math.floor(numRating);
    const half = numRating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(empty);
};
