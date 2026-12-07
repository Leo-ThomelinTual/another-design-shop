"use server";

import { cookies } from "next/headers";
import { useState } from "react";

export async function createCookie(
  name: string,
  value: string,
  options: string,
) {
  const cookieStore = await cookies();

  cookieStore.set({
    name: name,
    value: value + options,
  });
}

export async function getCookie(name: string) {
  const cookieStore = await cookies();

  const cookie = cookieStore.get(name);

  const cookieSplited = cookie?.pop().split(",").shift();

  return [cookieSplited];
}

const useLocalStorage = (key, initialValue) => {
  const [state, setState] = useState(() => {
    try {
      const value = window.localStorage.getItem(key);
      return value ? JSON.parse(value) : initialValue;
    } catch (error) {
      console.log(error);
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(state) : value;
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
      setState(value);
    } catch (error) {
      console.log(error);
    }
  };
  return [state, setState];
};

export default useLocalStorage;
