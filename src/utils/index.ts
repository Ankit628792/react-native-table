export const getSum = <T>(
  array: T[],
  key: keyof T,
): number => {
  return array.reduce((sum, item) => {
    const value = item[key];
    return sum + (typeof value === 'number' ? value : 0);
  }, 0);
};

export const isEven = (num: number): boolean => {
  return num % 2 === 0;
};

export const orderBy = <T>(
  array: T[],
  key: keyof T,
  directions: ('ASC' | 'DESC')[],
  type: 'number' | 'date' | 'string' = 'string',
): T[] => {
  return [...array].sort((a, b) => {
    const aValue = a[key];
    const bValue = b[key];
    const direction = directions[0] || 'ASC';

    let comparison = 0;

    if (type === 'number') {
      const aNum = typeof aValue === 'number' ? aValue : Number(aValue) || 0;
      const bNum = typeof bValue === 'number' ? bValue : Number(bValue) || 0;
      comparison = aNum - bNum;
    } else if (type === 'date') {
      const aDate = new Date(aValue as any).getTime();
      const bDate = new Date(bValue as any).getTime();
      comparison = aDate - bDate;
    } else {
      const aStr = String(aValue || '');
      const bStr = String(bValue || '');
      comparison = aStr.localeCompare(bStr);
    }

    return direction === 'ASC' ? comparison : -comparison;
  });
}; 