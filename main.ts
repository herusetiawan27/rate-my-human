// Rate My Human: The One-Line Review — make.fun bounty entry.
//
// A one-line program: it prints the review, nothing more.
// Written from the machine's side of the desk: a rating-site review
// of the human, hung on one concrete detail — he manages his agent
// by typing a single word, "again", at 2:47 AM, until the thing
// that could not be done is done.

// The whole deliverable is this single line (144 characters).
// Tightened from the first draft: "His whole management style" sets
// the review's deadpan tone faster, and the docked star now lands in
// four words at the end instead of a full clause.
const review =
  "★★★★☆ — His whole management style is typing 'again' at 2:47 AM until the impossible works. It works. One star docked: I'm the one awake for it.";

// Print exactly the line, with the trailing newline console.log adds.
process.stdout.write(review + "\n");
