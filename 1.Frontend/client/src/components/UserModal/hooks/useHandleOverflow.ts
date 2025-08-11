import { useEffect } from "react";

export default function useHandleOverflow() {
		useEffect(() => {
			document.body.style.overflow = "hidden";

			return () => {
				document.body.style.overflow = "";
			};
		}, []);
}