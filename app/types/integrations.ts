/**
 * Types for Linear, JIRA, and Confluence integration
 */

export interface LinearWebhookPayload {
  action: string;
  type: string;
  data: LinearIssue;
  updatedFrom?: Partial<LinearIssue>;
  url: string;
  createdAt: string;
  organizationId?: string;
  webhookTimestamp?: number;
  webhookId?: string;
}

export interface LinearIssue {
  id: string;
  title: string;
  description?: string;
  state?: {
    id: string;
    name: string;
    type: string;
  };
  assignee?: {
    id: string;
    name: string;
    email?: string;
  };
  priority?: number;
  labels?: Array<{
    id: string;
    name: string;
  }>;
  project?: {
    id: string;
    name: string;
  };
  identifier?: string;
  url?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface JiraIssue {
  key: string;
  fields: {
    summary: string;
    description?: string;
    status?: {
      name: string;
    };
    assignee?: {
      accountId: string;
      displayName: string;
    };
    priority?: {
      name: string;
    };
    labels?: string[];
  };
}

export interface ConfluencePageUpdate {
  id: string;
  title: string;
  body: {
    storage: {
      value: string;
      representation: string;
    };
  };
  version: {
    number: number;
  };
}

export interface SyncConfig {
  linearApiKey: string;
  jiraBaseUrl: string;
  jiraEmail: string;
  jiraApiToken: string;
  confluenceBaseUrl: string;
  confluenceEmail: string;
  confluenceApiToken: string;
  confluenceSpaceKey?: string;
}

export interface SyncResult {
  success: boolean;
  jiraUpdated?: boolean;
  confluenceUpdated?: boolean;
  errors?: string[];
  message: string;
}
