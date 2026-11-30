import type {
  ExperienceItem,
  ProjectCategory,
  ProjectItem,
  RoleLens,
  RoleLensId,
  SkillGroup,
} from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  roleType: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function getRoleLensById(lenses: RoleLens[], id: RoleLensId): RoleLens {
  return lenses.find((lens) => lens.id === id) ?? lenses[0];
}

export function filterAndSortProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  roleLens: RoleLensId,
): ProjectItem[] {
  const categoryFiltered =
    category === 'all'
      ? [...projects]
      : projects.filter((project) => project.category === category);

  if (roleLens === 'all') {
    return categoryFiltered;
  }

  return categoryFiltered.sort((a, b) => {
    const aMatch = a.relevantRoles.includes(roleLens) ? 1 : 0;
    const bMatch = b.relevantRoles.includes(roleLens) ? 1 : 0;
    if (aMatch !== bMatch) {
      return bMatch - aMatch;
    }
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }
    return 0;
  });
}

export function isSkillGroupHighlighted(
  group: SkillGroup,
  roleLens: RoleLensId,
): boolean {
  if (roleLens === 'all') {
    return false;
  }
  return group.relevantRoles.includes(roleLens);
}

export function isExperienceHighlighted(
  experience: ExperienceItem,
  roleLens: RoleLensId,
): boolean {
  if (roleLens === 'all') {
    return false;
  }
  return experience.relevantRoles.includes(roleLens);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.roleType.trim()) {
    errors.roleType = 'Please select an opportunity type.';
  }

  if (!input.message.trim() || input.message.trim().length < 12) {
    errors.message = 'Please share a brief note about the role or project (at least 12 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(recipientEmail: string, input: ContactFormInput): string {
  const subject = `[Portfolio Inquiry — ${input.roleType}] from ${input.name.trim()}`;
  const bodyLines = [
    `Hi Nasir,`,
    '',
    input.message.trim(),
    '',
    `---`,
    `Sender: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Target Role: ${input.roleType}`,
  ];
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}
