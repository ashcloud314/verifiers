function verifyGitHubSearchUrl(finalUrl) {
  try {
    const url = new URL(finalUrl);
    const q = url.searchParams.get("q");
    const type = url.searchParams.get("type");

    if (!q) {
      return { success: false, reason: "Missing query parameter 'q'" };
    }

    const decodedQ = decodeURIComponent(q).toLowerCase();

    const requiredTokens = [
      "repo:microsoft/playwright",
      "is:issue",
      "is:open",
      "label:bug"
    ];

    const tokensFound = requiredTokens.filter(t => decodedQ.includes(t));
    const missing = requiredTokens.filter(t => !decodedQ.includes(t));

    if (missing.length > 0 || type !== "issues") {
      return {
        success: false,
        reason: `Missing or incorrect constraints: ${missing.join(", ")}`,
        evidence: { tokensFound, type }
      };
    }

    return {
      success: true,
      reason: "URL query contains all required constraints",
      evidence: {
        repo: "microsoft/playwright",
        type,
        tokensFound
      }
    };
  } catch (err) {
    return { success: false, reason: "Invalid URL" };
  }
}

module.exports = verifyGitHubSearchUrl;

// Test execution
const testUrl = "https://github.com/search?q=repo%3Amicrosoft%2Fplaywright+is%3Aissue+is%3Aopen+label%3Abug&type=issues";
console.log("Task 1 Result:\n", JSON.stringify(verifyGitHubSearchUrl(testUrl), null, 2));