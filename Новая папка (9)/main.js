function analyzeNumbers(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return {
      max: null,
      min: null,
      average: null
    };
  }

  const max = Math.max(...arr);
  const min = Math.min(...arr);
  const sum = arr.reduce((acc, num) => acc + num, 0);
  const average = parseFloat((sum / arr.length).toFixed(2));

  return {
    max,
    min,
    average
  };
}