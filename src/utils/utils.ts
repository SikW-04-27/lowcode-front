export function debounce(func: Function, delay: number) {
  let timeoutId: NodeJS.Timeout;

  return function (...args: any[]) {
    // @ts-ignore
    const context = this;

    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      func.apply(context, args);
    }, delay);
  };
}
