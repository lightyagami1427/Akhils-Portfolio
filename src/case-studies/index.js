import rentesy from './rentesy';
import yourdost from './yourdost';
import brightcode from './brightcode';
import multibagg from './multibagg';
import planck from './planck';
import codeft from './codeft';

// Reading order for "Next case study". Each is opened by its slug (#case-rentesy).
export const caseStudyOrder = [rentesy, yourdost, brightcode, multibagg, planck, codeft];

export const caseStudies = Object.fromEntries(caseStudyOrder.map((study) => [study.slug, study]));
