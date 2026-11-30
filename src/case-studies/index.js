import rentesy from './rentesy';
import podtoposts from './podtoposts';
import joynt from './joynt';
import specter from './specter';
import planck from './planck';
import codeft from './codeft';
import brightcode from './brightcode';
import yourdost from './yourdost';
import multibagg from './multibagg';

// Reading order for "Next case study", matching the work tabs: SaaS, Websites, Mobile apps.
export const caseStudyOrder = [rentesy, podtoposts, joynt, specter, planck, codeft, brightcode, yourdost, multibagg];

export const caseStudies = Object.fromEntries(caseStudyOrder.map((study) => [study.slug, study]));
