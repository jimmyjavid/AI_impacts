const fetch = require('node-fetch');


async function getChatResponse(payload) {
    console.log("Prompt received in Javed-chatBot service:", payload.prompt);
  const response = await fetch('http://127.0.0.1:11434/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'tinyllama',
      prompt: payload.prompt,
      stream: false
    //   max_tokens: 50
    })
  });

//   const data = await response.text();
    const data = await response.json();
  return data;

}

module.exports = { getChatResponse };
