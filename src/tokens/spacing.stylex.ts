import * as stylex from "@stylexjs/stylex";

/** The suffix gives the size in CSS pixels at a 16 px root. */
export const spacing = stylex.defineConsts({
	s4: "0.25rem",
	/** Compact control padding only. */
	s6: "0.375rem",
	s8: "0.5rem",
	/** Standard control padding only. */
	s10: "0.625rem",
	s12: "0.75rem",
	s16: "1rem",
	s20: "1.25rem",
	s24: "1.5rem",
	s32: "2rem",
	s40: "2.5rem",
	s48: "3rem",
	s64: "4rem",
});
