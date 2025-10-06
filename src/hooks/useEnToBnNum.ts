import { useCallback } from "react";

const EN_TO_BN_DIGITS = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];

const useEnToBnNum = () => {
  return useCallback((input?: number | string): string => {
    if (input === undefined || input === null) return '';

    const str = input.toString();
    let result = '';
    for (let i = 0; i < str.length; i++) {
      const char = str[i];
      result += char >= '0' && char <= '9' ? EN_TO_BN_DIGITS[+char] : char;
    }
    return result;
  }, []);
};

export default useEnToBnNum;
