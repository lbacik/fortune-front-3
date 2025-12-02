import { Fortune } from '../types';

const BASE_URL = 'https://debian-12.api.fortune.luka.sh';

export const fortuneService = {
  /**
   * Fetches a single random fortune from the root endpoint.
   */
  async getRandomFortune(): Promise<Fortune> {
    try {
      const response = await fetch(BASE_URL);
      if (!response.ok) throw new Error('Network response was not ok');
      
      const contentType = response.headers.get("content-type");
      
      // Handle potential JSON or plain text responses
      if (contentType && contentType.includes("application/json")) {
        const json = await response.json();
        
        // Handle the structured response { fortune: string, file: string, index: number }
        if (json.fortune && json.file) {
           return {
             id: crypto.randomUUID(),
             text: json.fortune,
             file: json.file,
             index: json.index,
             category: json.file // Use file path as category hint
           };
        }

        // Fallback for simple JSON arrays or objects
        let text = "";
        if (Array.isArray(json)) {
           text = json[0];
        } else if (typeof json === 'object') {
           text = json.text || JSON.stringify(json);
        } else {
           text = String(json);
        }
        
        return {
          id: crypto.randomUUID(),
          text: text.trim(),
          category: 'Random'
        };

      } else {
        const text = await response.text();
        return {
          id: crypto.randomUUID(),
          text: text.trim(),
          category: 'Random'
        };
      }

    } catch (error) {
      console.error('Error fetching fortune:', error);
      return {
        id: 'error',
        text: "The spirits are silent. (Check your connection)",
        category: 'Error'
      };
    }
  },

  /**
   * Fetches directory listing or file content based on path.
   */
  async getExploreContent(path: string = ''): Promise<string[]> {
    // Construct URL: BASE_URL/path?explore=true
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    const url = cleanPath 
      ? `${BASE_URL}/${cleanPath}?explore=true` 
      : `${BASE_URL}/?explore=true`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch explore content');
    
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  },

  /**
   * Fetches a specific fortune by its file path and index.
   * URL: path/index?explore=true
   * Returns a JSON object: { fortune, file, index }
   */
  async getFortuneByIndex(path: string, index: number): Promise<Fortune> {
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    const url = `${BASE_URL}/${cleanPath}/${index}?explore=true`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch specific fortune');

    const data = await response.json();
    
    // Normalize response
    let text = "";
    let file = path;
    let idx = index;

    if (typeof data === 'object' && data.fortune) {
      text = data.fortune;
      if (data.file) file = data.file;
      if (data.index) idx = data.index;
    } else if (Array.isArray(data) && data.length > 0) {
      text = data[0];
    } else {
      text = String(data);
    }

    return {
      id: crypto.randomUUID(),
      text: text,
      file: file,
      index: idx,
      category: file
    };
  }
};