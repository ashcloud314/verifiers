const cheerio = require("cheerio");

function verifyFromHtml(htmlString, constraints = { maxPrice: 3000, city: "Pune", bedrooms: 2 }) {
  try {
    const $ = cheerio.load(htmlString);

    const rawPrice = $("[data-price]").attr("data-price");
    const rawCity = $("[data-city]").attr("data-city");
    const rawBedrooms = $("[data-bedrooms]").attr("data-bedrooms");

    const price = rawPrice ? Number(rawPrice) : null;
    const city = rawCity ? rawCity.trim() : null;
    const bedrooms = rawBedrooms ? Number(rawBedrooms) : null;

    const selectors = {
      price: "[data-price]",
      city: "[data-city]",
      bedrooms: "[data-bedrooms]"
    };

    const priceOk = price !== null && price <= constraints.maxPrice;
    const cityOk = city !== null && city.toLowerCase() === constraints.city.toLowerCase();
    const bedroomsOk = bedrooms !== null && bedrooms === constraints.bedrooms;

    if (priceOk && cityOk && bedroomsOk) {
      return {
        success: true,
        reason: `All constraints satisfied: price ${price} <= ${constraints.maxPrice}, city '${city}' matches, bedrooms ${bedrooms} = ${constraints.bedrooms}`,
        evidence: {
          price,
          city,
          bedrooms,
          selectors
        }
      };
    }

    const violations = [];
    if (!priceOk) violations.push(`price (${price} > ${constraints.maxPrice})`);
    if (!cityOk) violations.push(`city ('${city}' !== '${constraints.city}')`);
    if (!bedroomsOk) violations.push(`bedrooms (${bedrooms} !== ${constraints.bedrooms})`);

    return {
      success: false,
      reason: `Constraint violations: ${violations.join(", ")}`,
      evidence: {
        price,
        city,
        bedrooms,
        selectors
      }
    };

  } catch (err) {
    return {
      success: false,
      reason: "Failed to parse HTML string"
    };
  }
}

module.exports = verifyFromHtml;

// Test execution
const sampleHtml = `<article data-listing-id="PNE-123">
  <p data-price="2800">$2,800</p>
  <td data-city="Pune">Pune</td>
  <div data-bedrooms="2">2</div>
</article>`;

console.log("Task 3 Result:\n", JSON.stringify(verifyFromHtml(sampleHtml), null, 2));