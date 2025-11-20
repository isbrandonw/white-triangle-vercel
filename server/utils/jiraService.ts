import type { LinearIssue, JiraIssue } from '~/types/integrations';

/**
 * JIRA Integration Service
 * Handles synchronization of Linear issues to JIRA
 */
export class JiraService {
  private baseUrl: string;
  private email: string;
  private apiToken: string;
  private authHeader: string;

  constructor(baseUrl: string, email: string, apiToken: string) {
    this.baseUrl = baseUrl.replace(/\/$/, ''); // Remove trailing slash
    this.email = email;
    this.apiToken = apiToken;
    this.authHeader = `Basic ${Buffer.from(`${email}:${apiToken}`).toString('base64')}`;
  }

  /**
   * Find JIRA issue by Linear ID (stored in a custom field or label)
   */
  async findIssueByLinearId(linearId: string): Promise<JiraIssue | null> {
    try {
      // Search for JIRA issues with a label matching the Linear ID
      const jql = `labels = "linear-${linearId}"`;
      const response = await fetch(
        `${this.baseUrl}/rest/api/3/search?jql=${encodeURIComponent(jql)}`,
        {
          method: 'GET',
          headers: {
            'Authorization': this.authHeader,
            'Accept': 'application/json',
          },
        }
      );

      if (!response.ok) {
        console.error(`JIRA search failed: ${response.status} ${response.statusText}`);
        return null;
      }

      const data = await response.json();
      return data.issues && data.issues.length > 0 ? data.issues[0] : null;
    } catch (error) {
      console.error('Error finding JIRA issue:', error);
      return null;
    }
  }

  /**
   * Update JIRA issue with data from Linear
   */
  async updateIssue(jiraKey: string, linearIssue: LinearIssue): Promise<boolean> {
    try {
      const updateData = this.mapLinearToJira(linearIssue);
      
      const response = await fetch(
        `${this.baseUrl}/rest/api/3/issue/${jiraKey}`,
        {
          method: 'PUT',
          headers: {
            'Authorization': this.authHeader,
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ fields: updateData }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`JIRA update failed: ${response.status} ${response.statusText}`, errorText);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error updating JIRA issue:', error);
      return false;
    }
  }

  /**
   * Create a new JIRA issue from Linear data
   */
  async createIssue(linearIssue: LinearIssue, projectKey: string): Promise<string | null> {
    try {
      const issueData = this.mapLinearToJira(linearIssue);
      
      const response = await fetch(
        `${this.baseUrl}/rest/api/3/issue`,
        {
          method: 'POST',
          headers: {
            'Authorization': this.authHeader,
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fields: {
              project: { key: projectKey },
              ...issueData,
              // Add Linear ID as a label for future reference
              labels: [...(issueData.labels || []), `linear-${linearIssue.id}`],
            },
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`JIRA create failed: ${response.status} ${response.statusText}`, errorText);
        return null;
      }

      const data = await response.json();
      return data.key;
    } catch (error) {
      console.error('Error creating JIRA issue:', error);
      return null;
    }
  }

  /**
   * Map Linear issue fields to JIRA format
   */
  private mapLinearToJira(linearIssue: LinearIssue): Partial<JiraIssue['fields']> {
    const jiraFields: Partial<JiraIssue['fields']> = {
      summary: linearIssue.title,
    };

    if (linearIssue.description) {
      jiraFields.description = linearIssue.description;
    }

    if (linearIssue.labels && linearIssue.labels.length > 0) {
      jiraFields.labels = linearIssue.labels.map(label => label.name);
    }

    // Map Linear priority (0-4) to JIRA priority names
    if (linearIssue.priority !== undefined) {
      const priorityMap: Record<number, string> = {
        0: 'Lowest',
        1: 'Low',
        2: 'Medium',
        3: 'High',
        4: 'Highest',
      };
      jiraFields.priority = { name: priorityMap[linearIssue.priority] || 'Medium' };
    }

    return jiraFields;
  }

  /**
   * Sync Linear issue to JIRA
   */
  async syncIssue(linearIssue: LinearIssue, jiraProjectKey: string): Promise<boolean> {
    // First, try to find existing issue
    const existingIssue = await this.findIssueByLinearId(linearIssue.id);
    
    if (existingIssue) {
      // Update existing issue
      return await this.updateIssue(existingIssue.key, linearIssue);
    } else {
      // Create new issue
      const newKey = await this.createIssue(linearIssue, jiraProjectKey);
      return newKey !== null;
    }
  }
}

/**
 * Create a JIRA service instance
 */
export function createJiraService(
  baseUrl: string,
  email: string,
  apiToken: string
): JiraService {
  return new JiraService(baseUrl, email, apiToken);
}
