const formatPhoneNumber = (text: string) => {
  const cleaned = text.replace(/\D/g, '');
  let limited = cleaned.slice(0, 11);

  if (limited.startsWith('9') || limited.startsWith('8')) {
    limited = '7' + limited.slice(1);
  }

  if (limited.length === 0) return '';

  if (limited.length <= 1) {
    return `+${limited}`;
  }

  if (limited.length <= 4) {
    return `+${limited.slice(0, 1)} (${limited.slice(1)}`;
  }

  if (limited.length <= 7) {
    return `+${limited.slice(0, 1)} (${limited.slice(1, 4)}) ${limited.slice(
      4,
    )}`;
  }

  if (limited.length <= 9) {
    return `+${limited.slice(0, 1)} (${limited.slice(1, 4)}) ${limited.slice(
      4,
      7,
    )}-${limited.slice(7)}`;
  }

  return `+${limited.slice(0, 1)} (${limited.slice(1, 4)}) ${limited.slice(
    4,
    7,
  )}-${limited.slice(7, 9)}-${limited.slice(9)}`;
};

export { formatPhoneNumber };
