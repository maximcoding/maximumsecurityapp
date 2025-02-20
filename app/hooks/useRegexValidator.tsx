export const useRegexValidator = () => {

  const validatePattern = (value: string, pattern: string[]) => {
    if (!pattern) return true;
    // string pattern, one validation rule
    if (typeof pattern === 'string') {
      const condition = new RegExp(pattern, 'g');
      return condition.test(value);
    }
    // array patterns, multiple validation rules
    if (typeof pattern === 'object') {
      const conditions = pattern?.map(rule => new RegExp(rule, 'g'));
      return !conditions?.map(condition => condition.test(value)).includes(false);
    }
  }

  return {
    validatePattern
  }
}
