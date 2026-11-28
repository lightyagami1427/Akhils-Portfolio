import rentesy from './rentesy';
import yourdost from './yourdost';
import brightcode from './brightcode';
import specter from './specter';
import planck from './planck';
import codeft from './codeft';

// Reading order for "Next case study". Each is opened by its slug (#case-rentesy).
export const caseStudyOrder = [rentesy, yourdost, brightcode, specter, planck, codeft];

export const caseStudies = Object.fromEntries(caseStudyOrder.map((study) => [study.slug, study]));
