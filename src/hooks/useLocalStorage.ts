"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
	window.addEventListener("storage", callback);
	window.addEventListener("parks-storage", callback);

	return () => {
		window.removeEventListener("storage", callback);
		window.removeEventListener("parks-storage", callback);
	};
}

export function useLocalStorage<T>(key: string) {
	const raw = useSyncExternalStore(
		subscribe,
		() => localStorage.getItem(key),
		() => null,
	);

	const data: T[] = raw ? JSON.parse(raw) : [];

	function saveData(next: T[]) {
		localStorage.setItem(key, JSON.stringify(next));

		window.dispatchEvent(new Event("parks-storage"));
	}

	return [data, saveData] as const;
}
