export type Status = 'Pending' | 'Processing' | 'Completed' | 'Failed';

export interface TranscriptionJob {
  id: string;
  fileName: string;
  date: string;
  duration: string;
  status: Status;
  rawTranscript?: string;
  finalTranscript?: string;
  questionnaire?: string;
  createdAt: number; // Timestamp of creation in milliseconds
  speakerCount?: number;
}