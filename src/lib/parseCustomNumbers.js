export function parseCustomNumberList(rawText, { minItems = 0, maxItems = 7 } = {}) {
  const trimmed = rawText.trim();
  if (!trimmed) {
    if (minItems === 0) return { ok: true, values: [] };
    return {
      ok: false,
      error: "Masukkan minimal satu angka yang dipisahkan koma.",
    };
  }

  const tokens = trimmed
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

  if (tokens.length < minItems) {
    return {
      ok: false,
      error: `Masukkan minimal ${minItems} bilangan bulat.`,
    };
  }

  if (tokens.length > maxItems) {
    return {
      ok: false,
      error: `Maksimal ${maxItems} nilai agar visualisasi tetap terbaca jelas.`,
    };
  }

  const values = [];
  for (const token of tokens) {
    const num = Number(token);
    if (!Number.isInteger(num) || num < -999 || num > 9999) {
      return {
        ok: false,
        error: `Nilai "${token}" tidak valid. Gunakan bilangan bulat antara -999 hingga 9999.`,
      };
    }
    values.push(num);
  }

  return { ok: true, values };
}
