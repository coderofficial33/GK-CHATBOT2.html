// Clean human question → Wikipedia keyword
function cleanQuery(q){
  return q
    .toLowerCase()
    .replace(/who is|what is|where is|when is|tell me about|define|explain/gi,"")
    .replace(/\?/g,"")
    .trim();
}

async function getAnswer(question){
  const query = cleanQuery(question);

  // Wikipedia SEARCH
  const searchUrl =
   `https://en.wikipedia.org/w/api.php?origin=*&action=opensearch&search=${encodeURIComponent(query)}&limit=1&namespace=0&format=json`;

  const searchRes = await fetch(searchUrl);
  const searchData = await searchRes.json();

  if(!searchData[1].length){
    return "I couldn't find a clear answer.";
  }

  const title = searchData[1][0];

  // Wikipedia SUMMARY
  const summaryUrl =
   `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;

  const summaryRes = await fetch(summaryUrl);
  const summaryData = await summaryRes.json();

  if(!summaryData.extract){
    return "Answer found, but details are unavailable.";
  }

  // Give best factual line
  return summaryData.extract.split(".")[0] + ".";
}