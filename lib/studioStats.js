// The API doesn't return ratings yet — derive stable demo stats from the id
// so the same studio always shows the same numbers everywhere.
export function demoStats(id = "") {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) % 100000;

  return {
    rating: (4.6 + (hash % 40) / 100).toFixed(2),
    reviews: 20 + (hash % 180),
  };
}
