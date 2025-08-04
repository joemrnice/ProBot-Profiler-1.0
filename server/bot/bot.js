// import chatDB from "../botDB/chatDB.js";
// import { githubUsersDB, mapGithubUsersDB } from "../botDB/famousGithubUsersDB.js";

// // Helper function to sanitize input
// const sanitizeInput = (input) => {
//     return input.toLowerCase().trim();
// };

// // Extract keywords from chatDB
// const getChatDBKeywords = () => {
//     return Object.keys(chatDB || {});
// };

// // Extract categories from githubUsersDB
// const getGithubUsersDBCategories = () => {
//     return Object.keys(githubUsersDB || {});
// };

// // Find the best match for user input
// const findBestMatch = (input) => {
//     const sanitizedInput = sanitizeInput(input);
//     const chatKeywords = getChatDBKeywords();
//     const githubCategories = getGithubUsersDBCategories();
//     const allKeywords = [...chatKeywords, ...githubCategories];

//     // Exact match
//     for (const keyword of allKeywords) {
//         if (sanitizedInput === keyword) return { type: "exact", match: keyword };
//     }

//     // Word match
//     const words = sanitizedInput.split(/\s+/);
//     for (const word of words) {
//         if (allKeywords.includes(word)) return { type: "word", match: word };
//     }

//     // Partial match
//     for (const keyword of allKeywords) {
//         if (sanitizedInput.includes(keyword)) return { type: "partial", match: keyword };
//     }

//     return { type: "default", match: "default" };
// };

// // Helper function for delay
// const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// // Generate response based on match
// const generateResponse = async (userInput) => {
//     try {
//         const { match } = findBestMatch(userInput);
//         let responseLines;

//         if (chatDB[match]) {
//             // Use chatDB response (array of strings)
//             responseLines = chatDB[match];
//         } else if (githubUsersDB[match]) {
//             // Format githubUsersDB response (structured data)
//             const mappedData = mapGithubUsersDB(githubUsersDB)[match];
//             responseLines = mappedData.map((item) => {
//                 if (typeof item === "object") {
//                     return `Githuber: ${item.username}, Description: ${item.description}, Projects: ${item.notable_projects.join(", ")}, Followers: ${item.followers}`;
//                 }
//                 return item.content || item;
//             });
//         } else {
//             // Fallback to default response
//             responseLines = chatDB["default"];
//         }

//         let output = "\n\n";
//         for (const line of responseLines) {
//             output += line + "\n";
//             await delay(50); // Simulate typing delay
//         }

//         return output;
//     } catch (error) {
//         console.error("Error generating response:", error);
//         return "Sorry, an error occurred. Please try again later.";
//     }
// };

// export default generateResponse;


import chatDB from "../botDB/chatDB.js";
import { githubUsersDB, mapGithubUsersDB } from "../botDB/famousGithubUsersDB.js";
import famousScientists from "../botDB/famousScientistDB.js";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sanitizeInput = (input) => {
  return input.toLowerCase().trim().replace(/[^\w\s]/g, "");
};

const getChatDBKeywords = () => Object.keys(chatDB);
const getGithubUsersDBCategories = () => Object.keys(githubUsersDB);

const scientistFields = [...new Set(famousScientists.scientists.map(s => s.field.toLowerCase()))];

const findBestMatch = (input) => {
  const sanitizedInput = sanitizeInput(input);
  const inputWords = sanitizedInput.split(/\s+/);

  // Check for scientist name matches
  const matchingScientists = famousScientists.scientists
    .filter(s => {
      const nameWords = s.name.toLowerCase().split(/\s+/);
      return inputWords.some(word => nameWords.includes(word));
    })
    .map(s => s.name.toLowerCase());

  if (matchingScientists.length > 0) {
    return { type: "scientist_name", matches: matchingScientists };
  }

  // Check for scientist field matches
  if (scientistFields.includes(sanitizedInput)) {
    return { type: "scientist_field", match: sanitizedInput };
  }

  // Fallback to general keywords
  const allKeywords = [...getChatDBKeywords(), ...getGithubUsersDBCategories()];

  // Exact match
  if (allKeywords.includes(sanitizedInput)) {
    return { type: "keyword", match: sanitizedInput };
  }

  // Word match
  for (const word of inputWords) {
    if (allKeywords.includes(word)) {
      return { type: "keyword", match: word };
    }
  }

  // Partial match
  for (const keyword of allKeywords) {
    if (sanitizedInput.includes(keyword) || keyword.includes(sanitizedInput)) {
      return { type: "keyword", match: keyword };
    }
  }

  return { type: "default", match: "default" };
};

const formatScientist = (scientist) => {
  return `
Name: ${scientist.name}
Field: ${scientist.field}
Discoveries: ${scientist.discoveries.join(", ")}
Major Works: ${scientist.major_works.join(", ")}
Contributions: ${scientist.contributions}
`.trim();
};

const generateResponse = async (userInput) => {
  try {
    const result = findBestMatch(userInput);
    let responseLines;

    if (result.type === "scientist_name") {
      const matches = result.matches;
      if (matches.length === 1) {
        const scientist = famousScientists.scientists.find(
          s => s.name.toLowerCase() === matches[0]
        );
        responseLines = formatScientist(scientist).split("\n");
      } else {
        responseLines = [
          `Multiple scientists found: ${matches.join(", ")}. Please specify.`
        ];
      }
    } else if (result.type === "scientist_field") {
      const field = result.match;
      const scientistsInField = famousScientists.scientists.filter(
        s => s.field.toLowerCase() === field
      );
      const names = scientistsInField.map(s => s.name);
      responseLines = [`Scientists in ${field}:`, ...names];
    } else if (result.type === "keyword") {
      const match = result.match;
      if (chatDB[match]) {
        responseLines = chatDB[match];
      } else if (githubUsersDB[match]) {
        const mappedData = mapGithubUsersDB(githubUsersDB)[match];
        responseLines = mappedData.map(item => {
          if (typeof item === "object") {
            return `User: ${item.username}, Description: ${item.description}, Projects: ${item.notable_projects.join(", ")}, Followers: ${item.followers}`;
          } else {
            return item.content || item;
          }
        });
      } else {
        responseLines = chatDB["default"];
      }
    } else {
      responseLines = chatDB["default"];
    }

    let output = "\n\n";
    for (const line of responseLines) {
      output += line + "\n";
      await delay(50);
    }
    return output;
  } catch (error) {
    console.error("Error generating response:", error);
    return "Sorry, an error occurred. Please try again later.";
  }
};

export { generateResponse };