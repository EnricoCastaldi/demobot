const DIMENSION_WEIGHTS = {
  fit: 35,
  intent: 30,
  urgency: 25,
};

export function getOptionForAnswer(demo, stepId, value) {
  const step = demo.steps.find((item) => item.id === stepId);
  return step?.options.find((option) => option.value === value) ?? null;
}

export function calculateLeadProfile(demo, answers) {
  const totals = { fit: 0, intent: 0, urgency: 0 };
  const maxima = { fit: 0, intent: 0, urgency: 0 };

  demo.steps.forEach((step) => {
    Object.keys(totals).forEach((dimension) => {
      maxima[dimension] += Math.max(
        ...step.options.map((option) => option.score?.[dimension] ?? 0),
      );
    });

    const selected = step.options.find(
      (option) => option.value === answers[step.id],
    );

    if (!selected) return;

    Object.keys(totals).forEach((dimension) => {
      totals[dimension] += selected.score?.[dimension] ?? 0;
    });
  });

  const dimensions = Object.fromEntries(
    Object.keys(totals).map((dimension) => [
      dimension,
      maxima[dimension]
        ? Math.round((totals[dimension] / maxima[dimension]) * 100)
        : 0,
    ]),
  );

  const completion = Math.round(
    (Object.keys(answers).length / demo.steps.length) * 100,
  );

  const weightedScore = Object.entries(DIMENSION_WEIGHTS).reduce(
    (sum, [dimension, weight]) =>
      sum + (dimensions[dimension] / 100) * weight,
    0,
  );

  const qualityScore = (completion / 100) * 10;
  const score = Math.min(100, Math.round(weightedScore + qualityScore));

  return {
    score,
    completion,
    dimensions,
    tier: getLeadTier(score),
  };
}

export function getLeadTier(score) {
  if (score >= 85) return "priority";
  if (score >= 70) return "qualified";
  if (score >= 40) return "warm";
  return "cold";
}

export function rankRecommendations(demo, answers) {
  const criteriaWeights = {
    budget: 1.35,
    timeline: 1.15,
    contact: 1.2,
  };

  return demo.recommendations
    .map((item) => {
      const criteriaEntries = Object.entries(item.criteria ?? {});
      let earned = 0;
      let possible = 0;

      criteriaEntries.forEach(([key, acceptedValues]) => {
        const weight = criteriaWeights[key] ?? 1;
        possible += weight;
        if (acceptedValues.includes(answers[key])) earned += weight;
      });

      const match = possible ? Math.round((earned / possible) * 100) : 0;
      return { ...item, match };
    })
    .sort((a, b) => b.match - a.match);
}

export function getSelectedLabel(demo, stepId, value, language) {
  return getOptionForAnswer(demo, stepId, value)?.label?.[language] ?? value;
}
