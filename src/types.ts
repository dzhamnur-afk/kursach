/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SimulatorItem {
  id: string;
  name: string;
  russianName: string;
  size: string;
  dbFetchDelay: number; // in milliseconds
  description: string;
}

export interface Movie {
  id: string;
  title: string;
  originalTitle: string;
  year: number;
  rating: number;
  genre: string;
  duration: string;
  isPremium: boolean;
  description: string;
  posterBg: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  source: 'client' | 'proxy' | 'service';
  message: string;
  type: 'info' | 'warn' | 'success' | 'error';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CodeSnippet {
  language: 'java' | 'python';
  code: string;
  description: string;
}
