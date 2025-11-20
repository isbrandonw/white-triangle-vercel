import type { LinearWebhookPayload, SyncResult } from '~/types/integrations';
import { createJiraService } from '../../utils/jiraService';
import { createConfluenceService } from '../../utils/confluenceService';

/**
 * Linear webhook endpoint
 * Receives webhook events from Linear and syncs to JIRA and Confluence
 */
export default defineEventHandler(async (event): Promise<SyncResult> => {
  try {
    // Get the webhook payload
    const payload = await readBody<LinearWebhookPayload>(event);
    
    console.log('Received Linear webhook:', {
      action: payload.action,
      type: payload.type,
      issueId: payload.data?.id,
    });

    // Only process issue updates and creates
    if (payload.type !== 'Issue' || !['create', 'update'].includes(payload.action)) {
      return {
        success: true,
        message: 'Event type not processed (not an issue create/update)',
      };
    }

    const linearIssue = payload.data;
    
    if (!linearIssue || !linearIssue.id) {
      return {
        success: false,
        message: 'Invalid Linear issue data',
        errors: ['Missing issue data or ID'],
      };
    }

    // Get configuration from environment variables
    const config = useRuntimeConfig();
    
    const jiraBaseUrl = config.jiraBaseUrl;
    const jiraEmail = config.jiraEmail;
    const jiraApiToken = config.jiraApiToken;
    const jiraProjectKey = config.jiraProjectKey;
    
    const confluenceBaseUrl = config.confluenceBaseUrl;
    const confluenceEmail = config.confluenceEmail;
    const confluenceApiToken = config.confluenceApiToken;
    const confluenceSpaceKey = config.confluenceSpaceKey;

    const errors: string[] = [];
    let jiraUpdated = false;
    let confluenceUpdated = false;

    // Sync to JIRA if configured
    if (jiraBaseUrl && jiraEmail && jiraApiToken && jiraProjectKey) {
      try {
        const jiraService = createJiraService(jiraBaseUrl, jiraEmail, jiraApiToken);
        jiraUpdated = await jiraService.syncIssue(linearIssue, jiraProjectKey);
        
        if (!jiraUpdated) {
          errors.push('Failed to sync to JIRA');
        }
      } catch (error) {
        console.error('JIRA sync error:', error);
        errors.push(`JIRA sync error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    } else {
      console.log('JIRA sync skipped - missing configuration');
    }

    // Sync to Confluence if configured
    if (confluenceBaseUrl && confluenceEmail && confluenceApiToken && confluenceSpaceKey) {
      try {
        const confluenceService = createConfluenceService(
          confluenceBaseUrl,
          confluenceEmail,
          confluenceApiToken
        );
        confluenceUpdated = await confluenceService.syncIssue(linearIssue, confluenceSpaceKey);
        
        if (!confluenceUpdated) {
          errors.push('Failed to sync to Confluence');
        }
      } catch (error) {
        console.error('Confluence sync error:', error);
        errors.push(`Confluence sync error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    } else {
      console.log('Confluence sync skipped - missing configuration');
    }

    const success = (jiraUpdated || !jiraBaseUrl) && (confluenceUpdated || !confluenceBaseUrl);

    return {
      success,
      jiraUpdated,
      confluenceUpdated,
      errors: errors.length > 0 ? errors : undefined,
      message: success
        ? `Successfully synced Linear issue ${linearIssue.identifier || linearIssue.id}`
        : 'Sync completed with errors',
    };
  } catch (error) {
    console.error('Webhook processing error:', error);
    
    return {
      success: false,
      message: 'Failed to process webhook',
      errors: [error instanceof Error ? error.message : 'Unknown error'],
    };
  }
});
