import type { LinearIssue } from '~/types/integrations';

/**
 * Confluence Integration Service
 * Handles synchronization of Linear issues to Confluence pages
 */
export class ConfluenceService {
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
   * Find Confluence page by Linear ID (stored in page label or title)
   */
  async findPageByLinearId(linearId: string, spaceKey: string): Promise<any | null> {
    try {
      // Search for pages with a label matching the Linear ID
      const cql = `label = "linear-${linearId}" and space = "${spaceKey}"`;
      const response = await fetch(
        `${this.baseUrl}/rest/api/content/search?cql=${encodeURIComponent(cql)}`,
        {
          method: 'GET',
          headers: {
            'Authorization': this.authHeader,
            'Accept': 'application/json',
          },
        }
      );

      if (!response.ok) {
        console.error(`Confluence search failed: ${response.status} ${response.statusText}`);
        return null;
      }

      const data = await response.json();
      return data.results && data.results.length > 0 ? data.results[0] : null;
    } catch (error) {
      console.error('Error finding Confluence page:', error);
      return null;
    }
  }

  /**
   * Update Confluence page with data from Linear
   */
  async updatePage(pageId: string, linearIssue: LinearIssue, currentVersion: number): Promise<boolean> {
    try {
      const content = this.generatePageContent(linearIssue);
      
      const response = await fetch(
        `${this.baseUrl}/rest/api/content/${pageId}`,
        {
          method: 'PUT',
          headers: {
            'Authorization': this.authHeader,
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            version: {
              number: currentVersion + 1,
            },
            title: linearIssue.title,
            type: 'page',
            body: {
              storage: {
                value: content,
                representation: 'storage',
              },
            },
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Confluence update failed: ${response.status} ${response.statusText}`, errorText);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error updating Confluence page:', error);
      return false;
    }
  }

  /**
   * Create a new Confluence page from Linear data
   */
  async createPage(linearIssue: LinearIssue, spaceKey: string, parentPageId?: string): Promise<string | null> {
    try {
      const content = this.generatePageContent(linearIssue);
      
      const pageData: any = {
        type: 'page',
        title: linearIssue.title,
        space: {
          key: spaceKey,
        },
        body: {
          storage: {
            value: content,
            representation: 'storage',
          },
        },
        metadata: {
          labels: [
            {
              prefix: 'global',
              name: `linear-${linearIssue.id}`,
            },
          ],
        },
      };

      if (parentPageId) {
        pageData.ancestors = [{ id: parentPageId }];
      }

      const response = await fetch(
        `${this.baseUrl}/rest/api/content`,
        {
          method: 'POST',
          headers: {
            'Authorization': this.authHeader,
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(pageData),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Confluence create failed: ${response.status} ${response.statusText}`, errorText);
        return null;
      }

      const data = await response.json();
      return data.id;
    } catch (error) {
      console.error('Error creating Confluence page:', error);
      return null;
    }
  }

  /**
   * Generate Confluence storage format content from Linear issue
   */
  private generatePageContent(linearIssue: LinearIssue): string {
    let content = '<ac:layout><ac:layout-section ac:type="single"><ac:layout-cell>';
    
    // Add Linear identifier if available
    if (linearIssue.identifier) {
      content += `<p><strong>Linear Issue:</strong> <a href="${linearIssue.url || '#'}">${linearIssue.identifier}</a></p>`;
    }
    
    // Add description
    if (linearIssue.description) {
      content += `<h2>Description</h2><p>${this.escapeHtml(linearIssue.description)}</p>`;
    }
    
    // Add state
    if (linearIssue.state) {
      content += `<h2>Status</h2><p><ac:structured-macro ac:name="status"><ac:parameter ac:name="colour">Blue</ac:parameter><ac:parameter ac:name="title">${this.escapeHtml(linearIssue.state.name)}</ac:parameter></ac:structured-macro></p>`;
    }
    
    // Add assignee
    if (linearIssue.assignee) {
      content += `<h2>Assignee</h2><p>${this.escapeHtml(linearIssue.assignee.name)}</p>`;
    }
    
    // Add priority
    if (linearIssue.priority !== undefined) {
      const priorityNames = ['None', 'Low', 'Medium', 'High', 'Urgent'];
      content += `<h2>Priority</h2><p>${priorityNames[linearIssue.priority] || 'Medium'}</p>`;
    }
    
    // Add labels
    if (linearIssue.labels && linearIssue.labels.length > 0) {
      content += '<h2>Labels</h2><p>';
      content += linearIssue.labels.map(label => 
        `<ac:structured-macro ac:name="status"><ac:parameter ac:name="colour">Grey</ac:parameter><ac:parameter ac:name="title">${this.escapeHtml(label.name)}</ac:parameter></ac:structured-macro>`
      ).join(' ');
      content += '</p>';
    }
    
    // Add project info
    if (linearIssue.project) {
      content += `<h2>Project</h2><p>${this.escapeHtml(linearIssue.project.name)}</p>`;
    }
    
    // Add metadata
    if (linearIssue.updatedAt) {
      content += `<p><em>Last synced from Linear: ${new Date(linearIssue.updatedAt).toLocaleString()}</em></p>`;
    }
    
    content += '</ac:layout-cell></ac:layout-section></ac:layout>';
    
    return content;
  }

  /**
   * Escape HTML special characters
   */
  private escapeHtml(text: string): string {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    } as const;

    return text.replace(/[&<>"']/g, (char) => map[char as keyof typeof map]);
  }

  /**
   * Sync Linear issue to Confluence
   */
  async syncIssue(linearIssue: LinearIssue, spaceKey: string, parentPageId?: string): Promise<boolean> {
    // First, try to find existing page
    const existingPage = await this.findPageByLinearId(linearIssue.id, spaceKey);
    
    if (existingPage) {
      // Update existing page
      return await this.updatePage(existingPage.id, linearIssue, existingPage.version.number);
    } else {
      // Create new page
      const newPageId = await this.createPage(linearIssue, spaceKey, parentPageId);
      return newPageId !== null;
    }
  }
}

/**
 * Create a Confluence service instance
 */
export function createConfluenceService(
  baseUrl: string | undefined,
  email: string | undefined,
  apiToken: string | undefined
): ConfluenceService {
  // Fail fast with a clear message if required config is missing.
  if (!baseUrl || !email || !apiToken) {
    throw new Error(
      'Missing Confluence configuration: baseUrl, email and apiToken are required (createConfluenceService)'
    );
  }

  // After the guard, TypeScript narrows the types to `string`, so it's safe to pass them
  // into the ConfluenceService constructor (prevents Buffer.from(undefined)).
  return new ConfluenceService(baseUrl, email, apiToken);
}
