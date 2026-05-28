/**
 * Core type definitions for the ATS and Resume Auditor system.
 * Provides strongly-typed interfaces for all domain entities across the application.
 */

/**
 * Represents a single job opening in the ATS system.
 * Used for job management, candidate matching, and pipeline tracking.
 */
export interface Job {
  id: string;
  title: string;
  department: string;
  description: string;
  requiredSkills: string[];
  applicantCount: number;
  status: 'active' | 'draft' | 'archived';
  postedDate: Date;
  closingDate?: Date;
}

/**
 * Represents a candidate at any stage of the hiring pipeline.
 * Maintains full profile, experience, and pipeline state.
 */
export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: PipelineStage;
  jobId: string;
  resume: string; // Raw resume text
  skills: string[];
  experience: Experience[];
  appliedDate: Date;
  lastUpdated: Date;
  notes: string;
  score?: number;
  actionHistory: ActionLog[];
}

/**
 * Represents a single work experience entry on a candidate's profile.
 */
export interface Experience {
  id: string;
  company: string;
  jobTitle: string;
  duration: string;
  description: string;
}

/**
 * Represents an action taken on a candidate (status change, note, etc).
 * Used for audit trail and decision history.
 */
export interface ActionLog {
  id: string;
  type: 'status_change' | 'note_added' | 'interview_scheduled' | 'offer_made' | 'rejected';
  timestamp: Date;
  description: string;
  performedBy: string;
}

/**
 * Defines the distinct stages in the recruiting pipeline.
 * Candidates move through these stages as they progress.
 */
export type PipelineStage = 'Applied' | 'Screening' | 'Interviewing' | 'Offered' | 'Rejected';

/**
 * Detailed scoring breakdown for a student's resume.
 * Allocates 100 total points across four weighted categories.
 */
export interface ResumeScore {
  overall: number; // 0-100
  impact: number; // 0-30: Quantifiable Metrics & Impact
  formatting: number; // 0-20: Formatting & Scannability
  skills: number; // 0-30: Skills & Keyword Alignment
  structure: number; // 0-20: Structural Completeness
  feedback: Recommendation[];
}

/**
 * Represents a single recommendation or gap finding in resume analysis.
 * Provides actionable feedback for improvement.
 */
export interface Recommendation {
  id: string;
  category: 'impact' | 'formatting' | 'skills' | 'structure';
  severity: 'critical' | 'high' | 'medium' | 'low';
  message: string;
  example?: string;
  suggestions?: string[];
}

/**
 * Represents a student's complete resume profile with analysis results.
 */
export interface StudentResume {
  id: string;
  fileName: string;
  uploadedDate: Date;
  rawText: string;
  score: ResumeScore;
  bulletPoints: BulletPoint[];
  targetJobDescription?: string;
  missingKeywords?: string[];
}

/**
 * Represents a single bullet point from a resume.
 * Used for the X-Y-Z optimizer tool.
 */
export interface BulletPoint {
  id: string;
  original: string;
  optimized?: string;
  formula?: 'xyz' | 'none'; // X-Y-Z formula structure
  score?: number; // 0-10 impact score
}

/**
 * Structure for the X-Y-Z formula optimization output.
 * Follows: "Accomplished [X] as measured by [Y], by doing [Z]"
 */
export interface XYZOptimization {
  original: string;
  x: string; // What was accomplished
  y: string; // Measured/quantified by
  z: string; // The action/method used
  fullStatement: string;
  improvementScore: number; // 0-10
}
