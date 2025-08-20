import { assertEquals } from "jsr:@std/assert";

Deno.test('1 + 1 は 3 である', () => {
	// 1 + 1 は 3 であることを確かめる
	assertEquals(1 + 1, 3);
});
