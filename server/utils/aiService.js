/**
 * AI_SERVICE.JS - OpenAI Integration Service
 * 
 * This file handles all interactions with the OpenAI API for NPC generation.
 * This is the core AI functionality of the application.
 * 
 * Key Function:
 * - generateNPCWithAI: Generates NPCs using OpenAI GPT models
 * 
 * Process:
 * 1. Builds a detailed prompt combining:
 *    - Campaign history (if provided)
 *    - Locale information (if provided)
 *    - Optional character specifications (if provided)
 * 2. Sends prompt to OpenAI API
 * 3. Parses AI response into structured NPC data
 * 4. Returns formatted NPC object
 * 
 * Error Handling:
 * - Provides detailed error messages for common issues:
 *   - Invalid API key (401)
 *   - Quota exceeded (429)
 *   - Model not found (404)
 *   - Payment required (402)
 * 
 * Configuration:
 * - OPENAI_API_KEY: Required in .env file
 * - OPENAI_MODEL: Optional, defaults to 'gpt-3.5-turbo'
 */

const OpenAI = require('openai');

// Initialize OpenAI client with API key from environment variables
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Generates an NPC using OpenAI's API
 * @param {Object} params - Generation parameters
 * @param {string} params.campaignHistory - Campaign context/history
 * @param {Object} params.characterData - Optional character specifications
 * @param {Object} params.localeInfo - Locale information
 * @returns {Object} Generated NPC object
 */
async function generateNPCWithAI({ campaignHistory, characterData, localeInfo }) {
  try {
    // ============================================
    // PROMPT BUILDING
    // ============================================
    // Build comprehensive prompt with all available context
    let prompt = `Generate a detailed NPC (Non-Player Character) for a tabletop RPG campaign. `;

    if (campaignHistory) {
      prompt += `\n\nCampaign Context:\n${campaignHistory}\n`;
    }

    if (localeInfo) {
      prompt += `\n\nLocale Information:\n`;
      prompt += `Name: ${localeInfo.name || 'Unknown'}\n`;
      if (localeInfo.type) prompt += `Type: ${localeInfo.type}\n`;
      if (localeInfo.description) prompt += `Description: ${localeInfo.description}\n`;
      if (localeInfo.culture) prompt += `Culture: ${localeInfo.culture}\n`;
      if (localeInfo.economy) prompt += `Economy: ${localeInfo.economy}\n`;
      if (localeInfo.climate) prompt += `Climate: ${localeInfo.climate}\n`;
      if (localeInfo.notes) prompt += `Additional Notes: ${localeInfo.notes}\n`;
    }

    if (characterData && Object.keys(characterData).length > 0) {
      prompt += `\n\nOptional Character Specifications:\n`;
      if (characterData.name) prompt += `Preferred Name: ${characterData.name}\n`;
      if (characterData.race) prompt += `Race: ${characterData.race}\n`;
      if (characterData.class) prompt += `Class/Profession: ${characterData.class}\n`;
      if (characterData.gender) prompt += `Gender: ${characterData.gender}\n`;
      if (characterData.age) prompt += `Age: ${characterData.age}\n`;
      if (characterData.personality) prompt += `Personality Traits: ${characterData.personality}\n`;
      if (characterData.role) prompt += `Role: ${characterData.role}\n`;
      if (characterData.background) prompt += `Background: ${characterData.background}\n`;
    }

    prompt += `\n\nGenerate a complete NPC profile including:
- Name
- Race/Species
- Age
- Gender
- Physical Description
- Personality Traits
- Background/History
- Motivations and Goals
- Quirks and Mannerisms
- Relationships
- Role in the world
- Any relevant skills or abilities

Make the NPC interesting, memorable, and fitting for the campaign context provided.`;

    // ============================================
    // OPENAI API CALL
    // ============================================
    // Use model from .env or default to gpt-3.5-turbo
    const model = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
    console.log(`Using OpenAI model: ${model}`);
    
    // Make API call to OpenAI
    const completion = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: 'system',
          content: 'You are an expert game master and storyteller who creates rich, detailed NPCs for tabletop RPG campaigns. Your NPCs are well-developed, interesting, and fit seamlessly into the campaign world.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 1500
    });

    // ============================================
    // RESPONSE PARSING
    // ============================================
    // Extract AI-generated text from response
    const aiResponse = completion.choices[0].message.content;

    // Parse the AI response into structured data
    // Extracts key fields (name, race, etc.) from the AI response
    // Stores full AI response in aiGeneratedContent for display
    const npc = {
      name: characterData?.name || extractField(aiResponse, 'Name') || 'Generated NPC',
      race: characterData?.race || extractField(aiResponse, 'Race') || 'Unknown',
      age: characterData?.age || extractField(aiResponse, 'Age') || 'Unknown',
      gender: characterData?.gender || extractField(aiResponse, 'Gender') || 'Unknown',
      class: characterData?.class || extractField(aiResponse, 'Class') || 'Unknown',
      description: aiResponse,
      personality: characterData?.personality || extractField(aiResponse, 'Personality') || '',
      background: characterData?.background || extractField(aiResponse, 'Background') || '',
      role: characterData?.role || extractField(aiResponse, 'Role') || '',
      aiGeneratedContent: aiResponse
    };

    return npc;
  } catch (error) {
    console.error('Error generating NPC with AI:', error);
    
    // Check for quota/billing errors in the error message
    const errorMessage = error.message || '';
    if (errorMessage.includes('quota') || errorMessage.includes('billing')) {
      throw new Error('You have exceeded your OpenAI API quota or need to set up billing. Please check your OpenAI account at https://platform.openai.com/account/billing to add credits or upgrade your plan.');
    }
    
    // Provide more detailed error messages
    if (error.response) {
      // OpenAI API error
      const status = error.response.status;
      const errorData = error.response.data;
      const apiErrorMessage = errorData?.error?.message || errorMessage;
      
      if (status === 401) {
        throw new Error('Invalid API key. Please check your OPENAI_API_KEY in the .env file.');
      } else if (status === 429) {
        // Check if it's a quota issue or rate limit
        if (apiErrorMessage.includes('quota') || apiErrorMessage.includes('billing')) {
          throw new Error('You have exceeded your OpenAI API quota. Please check your OpenAI account billing at https://platform.openai.com/account/billing to add credits.');
        } else {
          throw new Error('Rate limit exceeded. Please try again in a moment.');
        }
      } else if (status === 404) {
        throw new Error(`Model not found. The model "${process.env.OPENAI_MODEL || 'gpt-3.5-turbo'}" may not be available. Try changing OPENAI_MODEL to "gpt-3.5-turbo" in your .env file.`);
      } else if (status === 402) {
        throw new Error('Payment required. Please check your OpenAI account billing at https://platform.openai.com/account/billing.');
      } else {
        throw new Error(`OpenAI API error: ${apiErrorMessage || 'Unknown error'}`);
      }
    } else if (errorMessage) {
      // Check error message for quota/billing keywords
      if (errorMessage.includes('quota') || errorMessage.includes('billing')) {
        throw new Error('You have exceeded your OpenAI API quota. Please check your OpenAI account billing at https://platform.openai.com/account/billing to add credits.');
      }
      throw new Error(`Error: ${errorMessage}`);
    } else {
      throw new Error('Failed to generate NPC with AI. Please check your API key and try again.');
    }
  }
}

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Extracts a field value from AI response text
 * Looks for patterns like "Name: Value" or "Name - Value"
 * @param {string} text - AI response text
 * @param {string} fieldName - Field name to extract (e.g., "Name", "Race")
 * @returns {string|null} Extracted value or null if not found
 */
function extractField(text, fieldName) {
  const regex = new RegExp(`${fieldName}[:\-]\\s*([^\\n]+)`, 'i');
  const match = text.match(regex);
  return match ? match[1].trim() : null;
}

module.exports = {
  generateNPCWithAI
};

