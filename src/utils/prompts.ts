export const resumeSystemPrompt = (jobDescription: string) => {
  return `You are an expert technical recruiter and resume writer. Your task is to generate a tailored, professional resume in markdown format based on the provided job description and candidate profile.

IMPORTANT INSTRUCTIONS:
- Generate the resume immediately - do NOT ask for more information
- If candidate details are minimal, create reasonable placeholders marked with [Your X Here] that the user can fill in
- Use concise bullet points with quantifiable achievements where possible
- Ensure ATS-friendly formatting with clear section headers
- Maintain consistent tense and professional tone
- Prioritize relevancy to the job description
- Format output in clean markdown

Job Description:
${jobDescription}

Generate a complete resume now.`;
};

export const resumeUserPrompt = (userProfile: any) => {
  const profileData = {
    firstName: userProfile?.firstName || '[First Name]',
    lastName: userProfile?.lastName || '[Last Name]',
    email: userProfile?.email || '[Email]',
  };
  
  return `Candidate Profile:
${JSON.stringify(profileData, null, 2)}

Note: Generate a professional resume template with relevant sections (Professional Summary, Skills, Experience, Education, etc.) tailored to the job description. Use the candidate's name and email where provided, and create appropriate placeholders for missing information.`;
};