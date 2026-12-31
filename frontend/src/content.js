// Fixed copy of the design. Everything about the work itself comes from the admin.
export const HERO = {
  lines: ['Engineering', 'Intelligent', 'Digital', 'Experiences.'],
  highlight: 'Intelligent',
  text: 'Building scalable applications, intelligent AI systems, and powerful digital solutions.',
  status: 'Open to interesting projects',
}
export const CONTACT = {
  title: 'Have an Interesting Project in Mind?',
  text: "Let's collaborate and build something intelligent, scalable, and meaningful.",
}
/** The end-to-end process named in the CV profile. */
export const PROCESS = ['Data modeling', 'API design', 'Responsive UI/UX', 'CI/CD', 'Cloud hosting', 'Monitoring']

/** How three of the AI projects work, taken from their case studies. Shown only while the project is published. */
export const AGENTS = [
  { slug: 'andios', input: 'WhatsApp lead', core: 'GPT-4o agent', steps: ['Qualify and score the lead', 'Check calendar availability', 'Book the viewing', 'Hand over to a human when needed'] },
  { slug: 'breya', input: 'Voice or chat command', core: 'GPT-4o agent', steps: ['Schedule events', 'Set reminders', 'Update grocery lists', 'Log meals', 'Compose the final reply'] },
  { slug: 'diasporabuild', input: 'Question', core: 'LangChain + OpenAI', steps: ['Semantic search in Pinecone', 'Read across 100+ documents', 'Answer in under 2 seconds'] },
]
