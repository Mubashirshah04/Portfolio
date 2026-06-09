/**
 * Helper to parse markdown article content and extract questions (headings ending in '?')
 * and their immediate answers to generate FAQ schema markup.
 */
export function extractFAQsFromMarkdown(content: string): { q: string; a: string }[] {
  if (!content) return [];
  
  const faqs: { q: string; a: string }[] = [];
  
  // Split the markdown by headings (starting with #)
  const sections = content.split(/^(?=(?:#{1,6}\s))/gm);
  
  for (const section of sections) {
    const lines = section.trim().split("\n");
    if (lines.length < 2) continue;
    
    const headingLine = lines[0].trim();
    // Check if the heading ends with a question mark
    const headingMatch = headingLine.match(/^#{1,6}\s+(.*\?)\s*$/);
    
    if (headingMatch) {
      const question = headingMatch[1].trim();
      
      // The answer is the rest of this section's content
      const answerBody = lines.slice(1).join("\n").trim();
      
      // Clean up markdown formatting (bold, italic, code, links, list characters)
      const cleanAnswer = answerBody
        .replace(/!\[.*?\]\(.*?\)/g, "") // Remove images
        .replace(/\[(.*?)\]\(.*?\)/g, "$1") // Simplify links to display text
        .replace(/[*_`#~=\-+>]/g, "") // Remove common markdown symbols
        .replace(/\s+/g, " ") // Replace multiple whitespaces/newlines with a single space
        .slice(0, 350) // Limit size to fit within Google's rich result character guidelines
        .trim();
        
      if (question && cleanAnswer.length > 10) {
        faqs.push({ q: question, a: cleanAnswer });
      }
    }
  }
  
  return faqs;
}
