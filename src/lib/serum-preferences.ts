export const serumPreferenceQuestions = [
  {
    prompt: "Which skin concern is your priority?",
    choices: [
      "Dryness or dehydration",
      "Fine lines or loss of firmness",
      "Dullness or uneven tone",
    ],
  },
  {
    prompt: "Which finish would you prefer?",
    choices: ["Fresh and dewy", "Smooth and refined", "Bright and even-looking"],
  },
  {
    prompt: "Where would you like to use your skincare?",
    choices: ["In a professional facial", "In my home routine", "Both"],
  },
] as const;

// Two distinct preference votes; routine context does not change formulation suggestions.
// Counts remain internal and never represent product efficacy or match percentages.
export function suggestSerumPreferences(answers: Partial<Record<number, number>>) {
  const votes = [0, 0, 0];
  for (const question of [0, 1]) {
    const choice = answers[question];
    if (choice !== undefined && Number.isInteger(choice) && choice >= 0 && choice < votes.length) {
      votes[choice] = (votes[choice] ?? 0) + 1;
    }
  }
  const highest = Math.max(...votes);
  return highest === 0 ? [] : votes.flatMap((vote, index) => (vote === highest ? [index] : []));
}
