// API client for domain classification
async function classifyDomain(domain) {
  try {
    const response = await fetch(`${CONFIG.API_URL}/classify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ domain }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error classifying domain:', error);
    throw error;
  }
}