import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  ROLE_LENSES,
  SKILL_GROUPS,
} from '../data/portfolioData';
import {
  buildMailtoHref,
  filterAndSortProjects,
  getRoleLensById,
  isExperienceHighlighted,
  isSkillGroupHighlighted,
  validateContactForm,
} from './portfolioLogic';

test('getRoleLensById returns matching lens and falls back to overview', () => {
  const aiLens = getRoleLensById(ROLE_LENSES, 'ai-llm');
  assert.equal(aiLens.id, 'ai-llm');
  assert.match(aiLens.headline, /LLM/i);

  const fallback = getRoleLensById(ROLE_LENSES, 'unknown' as never);
  assert.equal(fallback.id, 'all');
});

test('filterAndSortProjects filters strictly by category', () => {
  const aiProjects = filterAndSortProjects(PROJECTS, 'ai-cv', 'all');
  assert.ok(aiProjects.length >= 2);
  assert.ok(aiProjects.every((p) => p.category === 'ai-cv'));

  const fullStackProjects = filterAndSortProjects(PROJECTS, 'full-stack', 'all');
  assert.ok(fullStackProjects.length >= 3);
  assert.ok(fullStackProjects.every((p) => p.category === 'full-stack'));
});

test('filterAndSortProjects prioritizes role-relevant projects first', () => {
  const annotationOrder = filterAndSortProjects(PROJECTS, 'all', 'annotation');
  assert.equal(annotationOrder[0].id, 'genai-chatbot');

  const fullStackOrder = filterAndSortProjects(PROJECTS, 'all', 'full-stack');
  assert.ok(fullStackOrder[0].relevantRoles.includes('full-stack'));
});

test('isSkillGroupHighlighted and isExperienceHighlighted reflect active lens', () => {
  const aiSkillGroup = SKILL_GROUPS.find((g) => g.id === 'ai-llm')!;
  const fullStackSkillGroup = SKILL_GROUPS.find((g) => g.id === 'full-stack')!;

  assert.equal(isSkillGroupHighlighted(aiSkillGroup, 'all'), false);
  assert.equal(isSkillGroupHighlighted(aiSkillGroup, 'ai-llm'), true);
  assert.equal(isSkillGroupHighlighted(fullStackSkillGroup, 'annotation'), false);

  const ethara = EXPERIENCES.find((e) => e.id === 'ethara-ai')!;
  assert.equal(isExperienceHighlighted(ethara, 'all'), false);
  assert.equal(isExperienceHighlighted(ethara, 'ai-llm'), true);
  assert.equal(isExperienceHighlighted(ethara, 'full-stack'), false);
});

test('validateContactForm rejects empty or malformed fields and passes valid input', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    roleType: '',
    message: 'Too short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.roleType);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Priya Sharma',
    email: 'priya@acme-ai.com',
    roleType: 'AI / LLM Post-Training',
    message: 'We are hiring an LLM Post-Training Engineer and would love to connect.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref encodes subject and message body cleanly', () => {
  const href = buildMailtoHref(PROFILE.email, {
    name: 'Alex Chen',
    email: 'alex@company.io',
    roleType: 'Full-Stack Software',
    message: 'Interested in discussing our SWE role in Bengaluru.',
  });

  assert.ok(href.startsWith(`mailto:${PROFILE.email}?`));
  assert.ok(href.includes('Full-Stack%20Software'));
  assert.ok(href.includes('Alex%20Chen'));
  assert.ok(!href.includes('+'));
});
