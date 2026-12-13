// One switch for the RNA-seq code page.
//
// While RNASEQ_DRAFT is true:
//   - /code/rnaseq shows the draft line at the top and asks search engines
//     not to index it;
//   - the page is not linked from the navigation or from /code.
// Set it to false, in this one place, when the commands have passed review.
export const RNASEQ_DRAFT = true;

export const RNASEQ_DRAFT_LINE = 'Draft: under review. Do not rely on these commands yet.';
